import { baseFetch, /* baseFetchVoid, */ baseURL } from 'src/api/coreApi';

import { IScheduleTask, IScheduleTaskResponse } from './models';

export async function fetchScheduleTaskById({
  id,
  investmentProjectId,
}: {
  id: number | string;
  investmentProjectId: number;
}): Promise<IScheduleTaskResponse> {
  const fullURL = new URL(
    `${baseURL}/schedules/tasks/${id}?investment_project_id=${investmentProjectId}`,
  );

  return await baseFetch(fullURL);
}

export async function createScheduleTask({
  scheduleId,
  investmentProjectId,
  payload,
}: {
  scheduleId: number;
  investmentProjectId: number;
  payload: IScheduleTask;
}): Promise<IScheduleTask> {
  const fullURL = new URL(`${baseURL}/schedules/${scheduleId}/tasks/batch`);

  const data = {
    investment_project_id: investmentProjectId,
    create: [payload],
    update: [],
    delete: [],
  };

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function updateScheduleTask({
  scheduleId,
  investmentProjectId,
  id,
  payload,
}: {
  scheduleId: number;
  investmentProjectId: number;
  id: number;
  payload: IScheduleTask;
}): Promise<IScheduleTask> {
  const fullURL = new URL(`${baseURL}/schedules/${scheduleId}/tasks/batch`);

  const data = {
    investment_project_id: investmentProjectId,
    create: [],
    update: [
      {
        id,
        ...payload,
      },
    ],
    delete: [],
  };

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function deleteScheduleTask({
  scheduleId,
  investmentProjectId,
  id,
}: {
  scheduleId: number;
  investmentProjectId: number;
  id: number;
}): Promise<IScheduleTask> {
  const fullURL = new URL(`${baseURL}/schedules/${scheduleId}/tasks/batch`);

  const payload = {
    investment_project_id: investmentProjectId,
    create: [],
    update: [],
    delete: [
      {
        id,
      },
    ],
  };

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export async function massUpdateScheduleTask({
  scheduleId,
  investmentProjectId,
  ids,
  payload,
}: {
  scheduleId: number;
  investmentProjectId: number;
  ids: number[];
  payload: IScheduleTask;
}): Promise<IScheduleTask> {
  const fullURL = new URL(`${baseURL}/schedules/${scheduleId}/tasks/batch`);

  const data = {
    investment_project_id: investmentProjectId,
    create: [],
    update: ids.map((id) => ({
      id,
      ...payload,
    })),
    delete: [],
  };

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function massDeleteScheduleTask({
  scheduleId,
  investmentProjectId,
  ids,
}: {
  scheduleId: number;
  investmentProjectId: number;
  ids: number[];
}): Promise<IScheduleTask> {
  const fullURL = new URL(`${baseURL}/schedules/${scheduleId}/tasks/batch`);

  const payload = {
    investment_project_id: investmentProjectId,
    create: [],
    update: [],
    delete: ids.map((id) => ({ id })),
  };

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}
