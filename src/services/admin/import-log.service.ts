import { httpClient, type ApiResponse } from '../http';
import type { UserListMeta } from './user.service';

export interface ImportLogDto {
  id: number;
  category: string;
  originalFileName: string;
  logFileName: string;
  filePath: string;
  totalCount: number;
  successCount: number;
  errorCount: number;
  createdBy?: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface ImportLogListQuery {
  page?: number;
  limit?: number;
  category?: string;
  keyword?: string;
}

export interface ImportLogListResponse {
  items: ImportLogDto[];
  meta: UserListMeta;
}

export const importLogService = {
  async getImportLogs(
    params: ImportLogListQuery,
  ): Promise<ImportLogListResponse> {
    const res = await httpClient.get<never, ApiResponse<ImportLogListResponse>>(
      '/users/import-logs',
      { params },
    );
    return res.data;
  },

  async downloadImportLog(id: number): Promise<Blob> {
    return httpClient.get<never, Blob>(`/users/import-logs/${id}/download`, {
      responseType: 'blob',
    });
  },
};
