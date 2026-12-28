import { useState } from 'react';
import {
  Alert,
  Button,
  Input,
  Select,
  Space,
  Tag,
  Typography,
  message,
} from 'antd';
import { DownloadOutlined, ReloadOutlined } from '@ant-design/icons';
import { useImportLogs } from '../../hooks/useImportLogs';
import { useAdminTranslate } from '../../hooks/useTranslate';
import {
  importLogService,
  type ImportLogDto,
} from '../../services/admin/import-log.service';
import { triggerBlobDownload } from '../../helpers/download.helper';
import { AppTable, type AppColumnType } from '../../components/admin/AppTable';

const CATEGORY_COLOR_MAP: Record<string, string> = {
  USER: 'blue',
  ITEM: 'orange',
  ORDER: 'purple',
};

export function ImportHistoryPage() {
  const { t } = useAdminTranslate();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [category, setCategory] = useState<string>('');
  const [keyword, setKeyword] = useState('');
  const [downloadingId, setDownloadingId] = useState<number | null>(null);

  const { data, error, isLoading, mutate } = useImportLogs({
    page,
    limit,
    category: category || undefined,
    keyword: keyword || undefined,
  });

  const handleDownload = async (record: ImportLogDto) => {
    try {
      setDownloadingId(record.id);
      const blob = await importLogService.downloadImportLog(record.id);
      triggerBlobDownload(blob, record.logFileName);
    } catch {
      message.error(t('importHistory.downloadError'));
    } finally {
      setDownloadingId(null);
    }
  };

  const columns: AppColumnType<ImportLogDto>[] = [
    {
      title: t('importHistory.columns.category'),
      dataIndex: 'category',
      width: 110,
      render: (cat: string) => (
        <Tag color={CATEGORY_COLOR_MAP[cat] || 'default'}>{cat}</Tag>
      ),
    },
    {
      title: t('importHistory.columns.originalFileName'),
      dataIndex: 'originalFileName',
    },
    {
      title: t('importHistory.columns.totalCount'),
      dataIndex: 'totalCount',
      width: 90,
    },
    {
      title: t('importHistory.columns.successCount'),
      dataIndex: 'successCount',
      width: 110,
      render: (val: number) => <Tag color="green">{val}</Tag>,
    },
    {
      title: t('importHistory.columns.errorCount'),
      dataIndex: 'errorCount',
      width: 100,
      render: (val: number) => (
        <Tag color={val > 0 ? 'red' : 'default'}>{val}</Tag>
      ),
    },
    {
      title: t('importHistory.columns.createdBy'),
      dataIndex: 'createdBy',
      width: 110,
      render: (val?: number | null) => val ?? '—',
    },
    {
      title: t('importHistory.columns.createdAt'),
      dataIndex: 'createdAt',
      valueType: 'datetime',
    },
    {
      title: t('importHistory.columns.actions'),
      key: 'actions',
      width: 160,
      render: (_, record) => (
        <Button
          type="link"
          size="small"
          icon={<DownloadOutlined />}
          loading={downloadingId === record.id}
          onClick={() => void handleDownload(record)}
        >
          {t('importHistory.downloadButton')}
        </Button>
      ),
    },
  ];

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: 16,
          marginBottom: 20,
        }}
      >
        <div>
          <Typography.Title level={3} style={{ margin: 0 }}>
            {t('importHistory.title')}
          </Typography.Title>
          <Typography.Text type="secondary">
            {t('importHistory.subtitle')}
          </Typography.Text>
        </div>

        <Space wrap>
          <Select
            value={category}
            style={{ width: 160 }}
            onChange={(val) => {
              setCategory(val);
              setPage(1);
            }}
            options={[
              { value: '', label: t('importHistory.categories.all') },
              { value: 'USER', label: 'USER' },
              { value: 'ITEM', label: 'ITEM' },
              { value: 'ORDER', label: 'ORDER' },
            ]}
          />
          <Input.Search
            allowClear
            placeholder={t('importHistory.searchPlaceholder')}
            style={{ width: 240 }}
            onSearch={(val) => {
              setKeyword(val.trim());
              setPage(1);
            }}
          />
          <Button icon={<ReloadOutlined />} onClick={() => void mutate()}>
            {t('users.refreshButton')}
          </Button>
        </Space>
      </div>

      {error && (
        <Alert
          type="error"
          message={t('importHistory.fetchError')}
          showIcon
          style={{ marginBottom: 16 }}
        />
      )}

      <AppTable<ImportLogDto>
        rowKey="id"
        columns={columns}
        dataSource={data?.items ?? []}
        loading={isLoading}
        page={page}
        limit={limit}
        total={data?.meta?.total ?? 0}
        onPageChange={(nextPage, nextLimit) => {
          setPage(nextPage);
          setLimit(nextLimit);
        }}
      />
    </div>
  );
}
