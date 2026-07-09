/* eslint-disable camelcase */
import { baseFetch, buildURL } from 'src/api/coreApi';

import { IMasterReport, IPostMasterReport } from './models';

export async function fetchMasterReport({
  cluster_id,
  monitoring_version,
}: {
  cluster_id: number;
  monitoring_version: string;
}): Promise<IMasterReport> {
  const fullURL = buildURL('/master_reports', {
    cluster_id,
    monitoring_version,
  });

  return await baseFetch(fullURL);
}

export async function fetchMasterReportHistory({
  cluster_id,
}: {
  cluster_id: number;
}): Promise<IMasterReport> {
  const fullURL = buildURL('/master_reports/history', {
    cluster_id,
  });

  return await baseFetch(fullURL);
}

export async function generateMasterReport(
  dataBody: IPostMasterReport,
): Promise<IMasterReport> {
  const fullURL = buildURL('/master_reports/generate');

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function updateMasterReport(
  id: number,
  dataBody: IPostMasterReport,
): Promise<IMasterReport> {
  const fullURL = buildURL(`/master_reports/${id}`);

  return await baseFetch(fullURL, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}
