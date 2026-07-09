import { baseFetch, baseFetchVoid, baseURL, buildURL } from 'src/api/coreApi';
import { CalendarData } from './models';

export async function getCalendarData(
  startDate: string,
  endDate: string,
): Promise<CalendarData[]> {
  const urlString = `${baseURL}/calendar/combined/?start_date=${startDate}&end_date=${endDate}`;

  const fullURL = new URL(urlString);
  return await baseFetch(fullURL);
}

function buildFormDataForCalendar(
  files: File[] | null,
  docsIds?: (number | string)[] | null,
): FormData {
  const formData = new FormData();

  if (files) {
    files.forEach((file) => {
      formData.append('files', file);
    });
  }

  if (docsIds) {
    formData.append('document_ids', docsIds.join(','));
  }

  return formData;
}

export async function createDocument(
  files: File[] | null,
  reportId: number,
): Promise<{ message: string }> {
  const url = buildURL(`calendar_docs/?report_id=${reportId}`);
  const formData = buildFormDataForCalendar(files);

  return await baseFetch(url, { method: 'POST', body: formData }, true);
}

export async function updateDocument(
  file: Blob | null | string,
  documentId: number,
): Promise<{ message: string }> {
  const formData = new FormData();
  if (file) {
    formData.append('file', file);
  }
  const url = buildURL(`calendar_docs/update_document/${documentId}`);

  return await baseFetch(url, { method: 'POST', body: formData }, true);
}

export async function updateDocuments(
  files: File[] | null,
  reportId: number,
): Promise<{ message: string }> {
  const url = buildURL(`calendar_docs/update_report_files/${reportId}`);
  const formData = buildFormDataForCalendar(files);

  return await baseFetch(url, { method: 'POST', body: formData }, true);
}

export async function replaceDocsByIds(
  files: File[] | null,
  documentIds: number[],
): Promise<{ message: string }> {
  const url = buildURL('calendar_docs/replace_docs_by_ids/');
  const formData = buildFormDataForCalendar(files, documentIds);

  return await baseFetch(url, { method: 'POST', body: formData }, true);
}

export async function deleteDocument(documentId: number): Promise<void> {
  const fullURL = buildURL(`calendar_docs/delete_document/${documentId}`);

  await baseFetchVoid(fullURL, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
  });
}
