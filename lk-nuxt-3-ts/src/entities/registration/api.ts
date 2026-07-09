import { type ApiResponse, axios } from '@/app/api';
import { apiCall } from '@/app/api';
import {
  type confirmationUserRequest,
  type confirmationUserResponse,
  type registerUserRequestBody,
  type registerUserResponse,
} from '~/entities/registration/model';

export default {
  sendPhone,
  confirmationUser,
};

const registrationEndpoints = {
  sendPhone: (req: registerUserRequestBody) =>
    axios.post<ApiResponse<registerUserResponse>>(`/auth/registration/`, req),

  confirmationUser: (req: confirmationUserRequest) =>
    axios.post<ApiResponse<confirmationUserResponse>>(
      `/auth/confirmation/`,
      req,
    ),
};

async function sendPhone(
  req: registerUserRequestBody,
): Promise<ApiResponse<registerUserResponse>> {
  return apiCall(() => registrationEndpoints.sendPhone(req));
}

async function confirmationUser(
  req: confirmationUserRequest,
): Promise<ApiResponse<confirmationUserResponse>> {
  return apiCall(() => registrationEndpoints.confirmationUser(req));
}
