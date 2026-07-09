import { baseFetch, buildURL } from 'src/api/coreApi';
import { SimpleRecord } from 'src/api/gpun/api';
import { FactorAnalysis, FactorAnalysisGasProduction } from './models';

export async function fetchFactorAnalysisGasProduction({
  investment_project_id: projectId,
  monitoring_version: monitoring,
}: SimpleRecord): Promise<{
  items: FactorAnalysisGasProduction[];
}> {
  const fullURL = buildURL(
    `/gas_production/${projectId}?monitoring={monitoring}`,
    {
      monitoring,
    },
  );

  return await baseFetch(fullURL);
}

export async function fetchFactorAnalysis({
  investment_project_id: projectId,
  monitoring_version: monitoring,
}: SimpleRecord): Promise<{ items: Array<FactorAnalysis> }> {
  const fullURL = buildURL(
    `factor_analysis/factor_analysis?investment_project_id=${projectId}&monitoring_version=${monitoring}`,
  );

  return await baseFetch(fullURL);
}
