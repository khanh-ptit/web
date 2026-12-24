import { Table } from 'antd';
import type { ColumnType, TableProps } from 'antd/es/table';
import { useAdminTranslate } from '../../hooks/useTranslate';
import { DateText } from '../common/DateText';

export type AppColumnType<T> = ColumnType<T> & {
  valueType?: 'date' | 'datetime';
};

interface AppTableProps<T extends object> extends Omit<
  TableProps<T>,
  'columns' | 'pagination'
> {
  columns: AppColumnType<T>[];
  showStt?: boolean;
  page?: number;
  limit?: number;
  total?: number;
  onPageChange?: (page: number, limit: number) => void;
}

const DEFAULT_DATE_FIELDS = new Set(['createdAt', 'updatedAt']);

export function AppTable<T extends object>({
  columns,
  showStt = true,
  page = 1,
  limit = 10,
  total = 0,
  onPageChange,
  ...rest
}: AppTableProps<T>) {
  const { t } = useAdminTranslate();

  const normalizedColumns: ColumnType<T>[] = columns.map((col) => {
    const { valueType, ...antdCol } = col;
    if (antdCol.render) {
      return antdCol;
    }

    const fieldName =
      typeof antdCol.dataIndex === 'string' ? antdCol.dataIndex : '';
    const resolvedType =
      valueType ?? (DEFAULT_DATE_FIELDS.has(fieldName) ? 'date' : undefined);

    if (resolvedType === 'date' || resolvedType === 'datetime') {
      return {
        ...antdCol,
        render: (value: string | Date | null | undefined) => (
          <DateText value={value} showTime={resolvedType === 'datetime'} />
        ),
      };
    }

    return antdCol;
  });

  const finalColumns: ColumnType<T>[] = showStt
    ? [
        {
          title: t('common.stt'),
          key: '__stt__',
          width: 72,
          render: (_, __, index) => (page - 1) * limit + index + 1,
        },
        ...normalizedColumns,
      ]
    : normalizedColumns;

  return (
    <Table<T>
      {...rest}
      columns={finalColumns}
      pagination={
        onPageChange
          ? {
              current: page,
              pageSize: limit,
              total,
              showSizeChanger: true,
              onChange: onPageChange,
            }
          : false
      }
    />
  );
}
