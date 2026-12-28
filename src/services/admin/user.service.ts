import { httpClient, type ApiResponse } from '../http';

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

export interface ImportRowErrorDto {
  rowNumber: number;
  message: string;
}

export interface ImportResultDto {
  totalCount: number;
  successCount: number;
  errorCount: number;
  errors: ImportRowErrorDto[];
  importLogId?: number;
  logFileName?: string;
}

export const userService = {
  async getUsers(params: UserListQuery): Promise<UserListResponse> {
    const res = await httpClient.get<never, ApiResponse<UserListResponse>>(
      '/users/list',
      { params },
    );
    return res.data;
  },

  async getUserById(id: number): Promise<UserDto> {
    const res = await httpClient.get<never, ApiResponse<UserDto>>(
      `/users/${id}`,
    );
    return res.data;
  },

  async createUser(payload: CreateUserPayload): Promise<UserDto> {
    const res = await httpClient.post<never, ApiResponse<UserDto>>(
      '/users',
      payload,
    );
    return res.data;
  },

  async exportUsers(params?: UserListQuery): Promise<Blob> {
    return httpClient.get<never, Blob>('/users/export-list', {
      params,
      responseType: 'blob',
    });
  },

  async downloadImportTemplate(): Promise<Blob> {
    return httpClient.get<never, Blob>('/users/template-import/3', {
      responseType: 'blob',
    });
  },

  async importUsers(file: File): Promise<ImportResultDto> {
    const formData = new FormData();
    formData.append('file', file);
    const res = await httpClient.post<never, ApiResponse<ImportResultDto>>(
      '/users/import',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      },
    );
    return res.data;
  },
};
