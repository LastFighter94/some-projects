/* eslint-disable camelcase */
import { baseFetch, buildURL } from 'src/api/coreApi';
import { InvestProjectMessageResponse } from 'src/api/models';
import {
  Message,
  MessageBody,
  InvestmentProjectMessageBody,
  ProjectMessageBody,
  OperationMessageBody,
  ResponseMessageBody,
  SourceType,
} from './models';

/**
 * Получение списка сообщений
 *
 * @param {number|string} archive_period - Архивный период в годах
 * @return {Promise<{ messages: Message[] }>}
 */
export async function fetchMessages(
  id: { project_id: number | string } | { gant_id: number | string },
  archive_period?: number,
): Promise<{ messages: Message[] }> {
  const fullURL = buildURL('/messages/', {
    ...id,
    archive_period,
  });

  return await baseFetch(fullURL, {
    method: 'GET',
    headers: { accept: 'application/json' },
  });
}

export async function getMessage(messageId: number | string): Promise<Message> {
  const fullURL = buildURL(`/messages/${messageId}`);

  return await baseFetch(fullURL);
}

export async function deleteMessage(messageId: number | string): Promise<void> {
  const fullURL = buildURL(`/messages/${messageId}`);

  return await baseFetch(fullURL, {
    method: 'DELETE',
  });
}

export async function updateMessage(
  messageId: number | string,
  message: MessageBody,
): Promise<Message> {
  const fullURL = buildURL(`/messages/${messageId}`);

  return await baseFetch(fullURL, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(message),
  });
}

// ARCHIVE
export async function archiveMessage(
  messageId: number | string,
): Promise<void> {
  const fullURL = buildURL(`/messages/${messageId}/archive`);

  return await baseFetch(fullURL, {
    method: 'POST',
  });
}

export async function unarchiveMessage(
  messageId: number | string,
): Promise<void> {
  const fullURL = buildURL(`/messages/${messageId}/unarchive`);

  return await baseFetch(fullURL, {
    method: 'POST',
  });
}

// Mark as read
export async function markReadMessage(
  messageId: number | string,
): Promise<void> {
  const fullURL = buildURL(`/messages/${messageId}/mark_as_read/`);

  return await baseFetch(fullURL, {
    method: 'POST',
  });
}

export async function fetchMessagesCount(
  id: { project_id: number | string } | { gant_id: number | string },
): Promise<{ count: number }> {
  const fullURL = buildURL('/messages/operation/count', {
    ...id,
  });

  return await baseFetch(fullURL);
}

export async function uploadFileMessage(
  messageId: number | string,
  file: string | Blob,
): Promise<{ file_name: 'string' }> {
  const fullURL = buildURL(`/messages/${messageId}/upload_file`);

  const formData = new FormData();
  formData.append('file', file);

  return await baseFetch(fullURL, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
  });
}

export async function sendEmailMessage(
  message_to: string,
  link: string,
): Promise<string> {
  const fullURL = buildURL('/messages/send_email', {
    message_to,
    link,
  });

  return await baseFetch(fullURL, {
    method: 'POST',
  });
}

// Assignments
export async function createMessageAssignment(
  messageId: number | string,
  assignments: {
    title: string;
    content: string;
    assigned_to_email: string;
    control_date: string;
    is_urgent: boolean;
    status: string;
  },
): Promise<string> {
  const fullURL = buildURL(`/messages/${messageId}/assignments`);

  return await baseFetch(fullURL, {
    method: 'POST',
    body: JSON.stringify(assignments),
  });
}

export async function getMessageAssignment(
  messageId: number | string,
): Promise<string> {
  const fullURL = buildURL(`/messages/${messageId}/assignments`);

  return await baseFetch(fullURL);
}

export async function getMessageAssignmentCount(
  messageId: number | string,
): Promise<string> {
  const fullURL = buildURL(`/messages/${messageId}/assignments/count`);

  return await baseFetch(fullURL);
}

function buildFormDataForCreateMessage(
  message:
    | InvestmentProjectMessageBody
    | ProjectMessageBody
    | OperationMessageBody
    | ResponseMessageBody,
): FormData {
  const formData = new FormData();

  Object.entries(message).forEach(([key, value]) => {
    if (key !== 'file' && key !== 'recipient') {
      formData.append(key, String(value));
    }
  });

  const recipientsArray = message.recipient
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item !== '');

  recipientsArray.forEach((recipient) => {
    formData.append('recipient', recipient);
  });

  if (message.file) {
    formData.append('file', message.file);
  }

  return formData;
}

export async function createProjectMessage(
  message: ProjectMessageBody,
): Promise<Message> {
  const url = buildURL('/messages/project');
  const formData = buildFormDataForCreateMessage(message);

  return await baseFetch(url, { method: 'POST', body: formData });
}

export async function createOperationMessage(
  message: OperationMessageBody,
): Promise<Message> {
  const url = buildURL('/messages/operation');
  const formData = buildFormDataForCreateMessage(message);

  return await baseFetch(url, { method: 'POST', body: formData });
}

export async function createInvestProjectMessage(
  message: InvestmentProjectMessageBody,
  sourceType: SourceType,
): Promise<InvestProjectMessageResponse> {
  const url = buildURL(`/messages/invest_project?source_type=${sourceType}`);
  const formData = buildFormDataForCreateMessage(message);

  return await baseFetch(url, { method: 'POST', body: formData });
}

export async function createResponseMessage(
  message: ResponseMessageBody,
): Promise<Message> {
  const url = buildURL('/messages/response_to_message');
  const formData = buildFormDataForCreateMessage(message);

  return await baseFetch(url, { method: 'POST', body: formData });
}

export async function getResponseMessages(
  messageId: number | string,
): Promise<{ messages: Message[] }> {
  const fullURL = buildURL(`/messages/responses_to_message/${messageId}`);

  return await baseFetch(fullURL);
}
