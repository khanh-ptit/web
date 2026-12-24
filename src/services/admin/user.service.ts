import { httpClient, type ApiResponse } from "../http";

export interface UserDto {
  id: number;
  username: string;
  name: string;
  email: string;
  phone: string;
  status: number;
  createdAt: string;
  createdBy?: number;
  updatedAt: string;
}

export interface UserListMeta {
  total: number;
  page?: number;
  limit?: number;
}

export interface UserListResponse {
  items: UserDto[];
  meta: UserListMeta;
}

export interface UserListQuery {
  page?: number;
  limit?: number;
  keyword?: string;
}

export interface CreateUserPayload {
  name: string;
  username: string;
  email: string;
  phone: string;
  password: string;
}

export const userService = {
  async getUsers(params: UserListQuery): Promise<UserListResponse> {
    const res = await httpClient.get<ApiResponse<UserListResponse>>(
      "/users/list",
      { params },
    );
    return res.data.data;
  },

  async getUserById(id: number): Promise<UserDto> {
    const res = await httpClient.get<ApiResponse<UserDto>>(`/users/${id}`);
    return res.data.data;
  },

  async createUser(payload: CreateUserPayload): Promise<UserDto> {
    const res = await httpClient.post<ApiResponse<UserDto>>("/users", payload);
    return res.data.data;
  },
};
