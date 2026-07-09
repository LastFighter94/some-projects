/* eslint-disable camelcase */
import { baseFetch, baseFetchVoid, buildURL } from 'src/api/coreApi';
import { ProblemQuestion, ProblemQuestionBody } from './models';

export async function fetchProblemQuestions(): Promise<{
  data: Array<ProblemQuestion>;
}> {
  const fullURL = buildURL('/problem_questions');
  return await baseFetch(fullURL);
}

export async function createProblemQuestions(
  dataBody: ProblemQuestionBody,
): Promise<ProblemQuestion> {
  const fullURL = buildURL('/problem_questions');

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function updateProblemQuestions(
  problem_id: number | string,
  dataBody: ProblemQuestionBody,
): Promise<ProblemQuestion> {
  const fullURL = buildURL(`/problem_questions/${problem_id}`);

  return await baseFetch(fullURL, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dataBody),
  });
}

export async function deleteProblemQuestions(
  problem_id: number | string,
): Promise<void> {
  const fullURL = buildURL(`/problem_questions/${problem_id}`);

  await baseFetchVoid(fullURL, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
}
