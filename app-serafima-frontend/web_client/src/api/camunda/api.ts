import { baseFetch, baseURL, buildURL } from 'src/api/coreApi';
import { CamundaHistoryLog } from 'src/api/calendar/models';
import { CamundaAssignment, CamundaCalendar } from './models';

export const fetchLogHistory = async (
  reportId: number,
): Promise<{ items: CamundaHistoryLog[] }> => {
  const fullURL = buildURL(`camunda/uploaded_files_by_document_id/${reportId}`);

  return await baseFetch(fullURL);
};

export const fetchCamundaAssignments = async ({
  email,
  limit,
  offset,
  sortBy,
  sortDirection,
}: {
  email: string;
  limit: number;
  offset: number;
  sortBy?: string;
  sortDirection?: string;
}): Promise<{ total_records: number; data: CamundaAssignment[] }> => {
  if (email === 'all') {
    const url = buildURL('camunda/all_camunda_files_assignments', {
      limit,
      offset,
      sort_by: sortBy,
      sort_direction: sortDirection,
    });

    return await baseFetch(url);
  }

  const url = new URL(
    `${baseURL}/camunda/camunda_files_assignments?email=${email}`,
  );

  return await baseFetch(url);
};

function buildFormDataForCamunda(
  files: File[] | null,
  sourceLinksArr?: string[] | null,
): FormData {
  const formData = new FormData();

  // если нужно сделать так, чтобы был один файл и только
  // if (file) {
  //   formData.append('file', file);
  // }

  if (files) {
    files.forEach((file) => {
      formData.append('files', file);
    });
  }

  if (sourceLinksArr) {
    sourceLinksArr.forEach((sLink) => {
      formData.append('source_link', sLink);
    });
  }

  return formData;
}

export async function sendFileOrLinkToCamunda(
  taskId: number | undefined,
  dataType: 'link' | 'file',
  file: File[] | null,
  sourceLink: string[] | null,
): Promise<{ message: string }> {
  const url = buildURL(`schedules/tasks/${taskId}/completion`);

  let formData;

  if (dataType === 'file') {
    formData = buildFormDataForCamunda(file);
  }

  if (dataType === 'link') {
    formData = buildFormDataForCamunda(null, sourceLink);
  }

  return await baseFetch(url, { method: 'POST', body: formData });
}

export async function getCamundaCalendarData(
  month: string,
  year: string,
): Promise<{ data: CamundaCalendar[] }> {
  const urlString = `${baseURL}/camunda/calendar?month=${month}&year=${year}`;

  const fullURL = new URL(urlString);
  return await baseFetch(fullURL);
}
