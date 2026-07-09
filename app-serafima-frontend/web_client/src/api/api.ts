import { baseURL, baseFetch, buildURL } from 'src/api/coreApi';

export * from './checklist/api';
export * from './messages/api';
export * from './dashboard/api';

import { IMemo } from 'src/components/confluence/model';
import {
  ProjectCard,
  Task,
  InvestmentProject,
  GanttItem,
  OperNews,
  MilestoneNews,
  WellPadsStatus,
  KprData,
  AdditionalOpex,
  Timeline,
} from './models';

export type { ProjectCard };

export async function fetchInvestment(): Promise<{
  investment_projects: InvestmentProject[];
}> {
  const fullURL = buildURL('/investment_projects');

  return await baseFetch(fullURL);
}

export async function fetchMonitoring(): Promise<{
  monitoring_versions: Array<string>;
}> {
  const fullURL = buildURL('/scripts/gantt/monitoring_versions');

  return await baseFetch(fullURL);
}

export async function fetchBoards(investmentProjectId: number): Promise<{
  projects: ProjectCard[];
}> {
  const fullURL = buildURL(
    `/investment_projects/${investmentProjectId}/projects`,
  );

  return await baseFetch(fullURL);
}

// TODO: Проверить актуальность
export async function fetchTasks(id: number): Promise<{ assignments: Task[] }> {
  const fullURL = new URL(`${baseURL}/projects/${id}/assignments`);
  const response = await fetch(fullURL);

  if (!response.ok) {
    throw new Error(`Error fetching ${fullURL}: ${response.statusText}`);
  }
  return await response.json();
}

export async function fetchGanttTree(options: {
  invest_project_id?: string | number;
  project_code?: string;
  mvz_code?: string;
  monitoring?: string;
  max_level?: number;
  node_id?: number;
}): Promise<{ gantt_items: Array<GanttItem> }> {
  const fullURL = buildURL('/scripts/gantt_tree', options);

  return await baseFetch(fullURL);
}

export async function sendFilesGateOne(id: number, formData: FormData) {
  const fullURL = new URL(
    `${baseURL}/investment_projects/${id}/files/passport_un`,
  );
  const response = await fetch(fullURL, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.detail || 'Ошибка загрузки файла');
  }

  return await response.json();
}

export async function fetchConfluence(): Promise<{
  confluence_memo: Array<IMemo>;
}> {
  const fullURL = buildURL('/scripts/confluence_memo');

  return await baseFetch(fullURL);
}

export async function fetchOperNews(
  projectId: number,
): Promise<{ oper_news: OperNews[]; tasks_1c_do: OperNews[] }> {
  const fullURL = new URL(
    `${baseURL}/news/?invest_project_id=${projectId}&is_oper=true`,
  );
  return baseFetch(fullURL);
}

export async function fetchMilestoneNews(
  projectId: number,
): Promise<{ milestone_news: MilestoneNews[] }> {
  const fullURL = new URL(
    `${baseURL}/news/?invest_project_id=${projectId}&is_oper=false`,
  );
  return baseFetch(fullURL);
}

export async function fetchWellPadsStatus(
  projectId: number,
  monitoring: string,
): Promise<{ data: WellPadsStatus[] }> {
  const fullURL = new URL(
    `${baseURL}/well_pads_status/?investment_project_id=${projectId}&monitoring=${monitoring}`,
  );
  return baseFetch(fullURL);
}

export async function fetchKprData(
  projectId: number,
): Promise<{ kpr_data: KprData[] }> {
  const fullURL = new URL(
    `${baseURL}/df/kpr/?investment_project_id=${projectId}`,
  );
  return baseFetch(fullURL);
}

export async function fetchAdditionalOpexData(
  projectId: number,
): Promise<{ items: AdditionalOpex[] }> {
  const fullURL = new URL(`${baseURL}/opex/additional-opex/${projectId}`);
  return baseFetch(fullURL);
}

export async function fetchApiTimeline({
  projectId,
  monitoring,
}: {
  projectId: number;
  monitoring: string;
}): Promise<{ timelines: Timeline[] }> {
  const fullURL = new URL(
    `${baseURL}/timeline/${projectId}?monitoring_version=${monitoring}`,
  );
  return baseFetch(fullURL);
}
