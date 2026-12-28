import useSWR from 'swr';
import {
  importLogService,
  type ImportLogListQuery,
} from '../services/admin/import-log.service';

export function useImportLogs(query: ImportLogListQuery) {
  return useSWR(
    [
      'import-logs',
      query.page,
      query.limit,
      query.category ?? '',
      query.keyword ?? '',
    ],
    () => importLogService.getImportLogs(query),
    {
      keepPreviousData: true,
      revalidateOnFocus: false,
    },
  );
}
