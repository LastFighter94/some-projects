import { apiCall, type ApiResponse, axios } from '@/app/api';
import type {
  DeleteUserInfoPayload,
  NewUserInfoPayload,
  NewUserInfoResponse,
  DeleteUserInfoResponse,
  UserInfo,
} from '~/entities/user/model';

export default {
  getUserInfo,
  updateUserInfo,
  deleteUserInfo,
};

const userEndpoints = {
  getUserInfo: () => axios.get<ApiResponse<UserInfo>>(`user/getinfo/`),
  updateUserInfo: (req: NewUserInfoPayload) =>
    axios.post<ApiResponse<NewUserInfoResponse>>(`user/updateinfo/`, req),
  deleteUserInfo: (req: DeleteUserInfoPayload) =>
    axios.post<ApiResponse<DeleteUserInfoResponse>>(
      `user/deletepersonaldata/`,
      req,
    ),
};

async function getUserInfo(): Promise<ApiResponse<UserInfo>> {
  return apiCall(() => userEndpoints.getUserInfo());
}

async function updateUserInfo(
  req: NewUserInfoPayload,
): Promise<ApiResponse<NewUserInfoResponse>> {
  return apiCall(() => userEndpoints.updateUserInfo(req));
}

async function deleteUserInfo(
  req: DeleteUserInfoPayload,
): Promise<ApiResponse<DeleteUserInfoResponse>> {
  return apiCall(() => userEndpoints.deleteUserInfo(req));
}
