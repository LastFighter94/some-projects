import dayjs from 'dayjs';
import { formatDateString } from 'src/common/formatDate';
import {
  AssignmentItemRaw,
  AssignmentItem,
} from 'src/modules/assignments/types';

const getTextStatus = (status: string) => {
  const mapStatus: Record<string, string> = {
    in_progress: 'В работе',
    closed: 'Закрыто',
    opened: 'Создано',
    started: 'Начато',
  };
  return mapStatus[status] ?? status;
};

const checkExpired = (date: string) => {
  if (!date) {
    return false;
  }

  return dayjs(date).isBefore(dayjs());
};

const getControlDateCountdown = (date: string) => {
  if (!date) {
    return null;
  }

  const isBefore = dayjs(date).isBefore(dayjs());

  if (isBefore) {
    return 0;
  }

  const diffD = dayjs(date).diff(dayjs(), 'day');
  const diffM = dayjs(date).diff(dayjs(), 'month');
  const diffY = dayjs(date).diff(dayjs(), 'year');

  return diffY ? `${diffY} г.` : diffM ? `${diffM} мес.` : `${diffD} д.`;
};

const getTruncatedLabel = (label: string, maxLength = 35) =>
  label.length > maxLength ? `${label.slice(0, maxLength)}...` : label;

export const prepareAssignment = (
  rawData: AssignmentItemRaw,
): AssignmentItem => {
  const data: Partial<AssignmentItem> = {
    id: rawData.id,
    title: rawData.title,
    content: rawData.content,
    status: rawData.status,
    commentary: rawData.commentary,
    isUrgent: rawData.is_urgent ?? false,
    controlDate: rawData.control_date,
    responsibles: rawData.responsibles,
    owners: rawData.owners,
    statusText: getTextStatus(rawData.status),
    countdown: getControlDateCountdown(rawData.control_date),
    parentAssignmentId: rawData.parent_assignment_id,
    message_id: rawData.message_id,
    assignmentFiles: rawData.assignment_files.map((file) => ({
      id: file.id,
      fileUrl: file.file_url,
      label: getTruncatedLabel(
        file.original_filename || file.file_url || 'Приложение',
      ),
      originalFilename: file.original_filename,
    })),

    operation: rawData.operation,

    isClosed: rawData.status === 'closed',
    isProgress: rawData.status === 'in_progress',
    isOpened: rawData.status === 'opened',
    isExpired: checkExpired(rawData.control_date),
  };

  data.controlDateFormattedFull = rawData.control_date
    ? formatDateString(rawData.control_date, 'DD MMMM YYYY')
    : '';
  data.controlDateFormattedShort = rawData.control_date
    ? formatDateString(rawData.control_date)
    : '';
  data.createDateFormattedFull = rawData.created_at
    ? formatDateString(rawData.created_at, 'DD MMMM YYYY')
    : '';

  return data as AssignmentItem;
};
