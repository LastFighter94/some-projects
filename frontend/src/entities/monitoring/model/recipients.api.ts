import { http } from "@/shared/api/http";
import { assertSuccess } from "@/shared/api/assert-success";
import type { ApiEnvelope } from "@/shared/api";

export type RecipientDto = {
  id: number;
  chat_id: number;
  name: string;
  active: boolean;
  created_at: string;
  updated_at: string;
};

type RecipientsListResponse = ApiEnvelope<RecipientDto[]>;
type RecipientResponse = ApiEnvelope<RecipientDto>;
type DeleteResponse = ApiEnvelope<null>;

export async function getRecipients(): Promise<RecipientDto[]> {
  const { data } = await http.get<RecipientsListResponse>("/api/v1/monitoring/recipients");
  return assertSuccess(data) ?? [];
}

export async function addRecipient(body: {
  chat_id: number;
  name?: string;
}): Promise<RecipientDto> {
  const { data } = await http.post<RecipientResponse>("/api/v1/monitoring/recipients", body);
  return assertSuccess(data);
}

export async function updateRecipient(
  id: number,
  body: { name?: string; active?: boolean },
): Promise<RecipientDto> {
  const { data } = await http.patch<RecipientResponse>(`/api/v1/monitoring/recipients/${id}`, body);
  return assertSuccess(data);
}

export async function deleteRecipient(id: number): Promise<null> {
  const { data } = await http.delete<DeleteResponse>(`/api/v1/monitoring/recipients/${id}`);
  return assertSuccess(data);
}
