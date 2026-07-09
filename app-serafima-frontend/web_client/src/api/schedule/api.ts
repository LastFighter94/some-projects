import { baseFetch, baseURL } from 'src/api/coreApi';

import { IScheduleTaskResponse } from 'src/api/scheduleTasks/models';
import { ISchedule } from './models';

export async function fetchSchedules({
  investmentProjectId,
}: {
  investmentProjectId: number;
}): Promise<{ items: ISchedule[] }> {
  const fullURL = new URL(
    `${baseURL}/schedules?investment_project_id=${investmentProjectId}`,
  );

  return await baseFetch(fullURL);
}

export async function fetchScheduleById({
  id,
  investmentProjectId,
  pagination,
}: {
  id: number | string;
  investmentProjectId: number;
  pagination?: {
    page: number;
    rowsPerPage: number;
  };
}): Promise<{
  schedule: ISchedule;
  tasks: { items: IScheduleTaskResponse[]; total_count: number };
}> {
  if (pagination) {
    const fullURL = new URL(
      `${baseURL}/schedules/${id}?investment_project_id=${investmentProjectId}&task_page=${pagination.page}&task_page_size=${pagination.rowsPerPage}`,
    );

    return await baseFetch(fullURL);
  }

  const fullURL = new URL(`${baseURL}/schedules/${id}`);

  return await baseFetch(fullURL);
}

export async function createSchedule({
  investmentProjectId,
  payload,
}: {
  investmentProjectId: number;
  payload: ISchedule;
}): Promise<ISchedule> {
  const fullURL = new URL(
    `${baseURL}/schedules?investment_project_id=${investmentProjectId}`,
  );

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export async function editSchedule({
  id,
  investmentProjectId,
  payload,
}: {
  id: number;
  investmentProjectId: number;
  payload: ISchedule;
}): Promise<ISchedule> {
  const fullURL = new URL(
    `${baseURL}/schedules/${id}?investment_project_id=${investmentProjectId}`,
  );

  return await baseFetch(fullURL, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export async function deleteSchedule({
  id,
  investmentProjectId,
}: {
  id: number;
  investmentProjectId: number;
}): Promise<void> {
  const fullURL = new URL(
    `${baseURL}/schedules/${id}?investment_project_id=${investmentProjectId}`,
  );

  return await baseFetch(
    fullURL,
    {
      method: 'DELETE',
    },
    true,
  );
}

export async function createScheduleNewVersion({
  id,
  investmentProjectId,
}: {
  id: number;
  investmentProjectId: number;
}): Promise<ISchedule> {
  const fullURL = new URL(
    `${baseURL}/schedules/${id}/create_new_version?investment_project_id=${investmentProjectId}`,
  );

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
  });
}
