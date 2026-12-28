import { useState } from 'react';
import dayjs from 'dayjs';
import { Alert, Button, Input, Space, Tag, Typography, message } from 'antd';
import {
  DownloadOutlined,
  EyeOutlined,
  PlusOutlined,
  ReloadOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import { useUsersList } from '../../hooks/useUsers';
import { useAdminTranslate } from '../../hooks/useTranslate';
import { userService, type UserDto } from '../../services/admin/user.service';
import { triggerBlobDownload } from '../../helpers/download.helper';
import { AppTable, type AppColumnType } from '../../components/admin/AppTable';
import { UserFormModal } from '../../components/admin/UserFormModal';
import { UserDetailDrawer } from '../../components/admin/UserDetailDrawer';
import { UserImportModal } from '../../components/admin/UserImportModal';

export function UsersPage() {
  const { t } = useAdminTranslate();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [keyword, setKeyword] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [detailUserId, setDetailUserId] = useState<number | null>(null);

  const handleExport = async () => {
    try {
      setExporting(true);
      const blob = await userService.exportUsers({
        keyword: keyword || undefined,
      });
      const timestamp = dayjs().format('YYYYMMDD_HHmmss');
      triggerBlobDownload(
        blob,
        `${t('users.exportFilePrefix')}_${timestamp}.xlsx`,
      );
    } catch {
      message.error(t('users.exportError'));
    } finally {
      setExporting(false);
    }
  };

  const { data, error, isLoading, mutate } = useUsersList({
    page,
    limit,
    keyword: keyword || undefined,
  });

  const columns: AppColumnType<UserDto>[] = [
    {
      title: t('users.columns.name'),
      dataIndex: 'name',
    },
    {
      title: t('users.columns.username'),
      dataIndex: 'username',
    },
    {
      title: t('users.columns.email'),
      dataIndex: 'email',
    },
    {
      title: t('users.columns.phone'),
      dataIndex: 'phone',
    },
    {
      title: t('users.columns.status'),
      dataIndex: 'status',
      render: (status: number) => (
        <Tag color={status === 1 ? 'green' : 'default'}>
          {status === 1 ? t('users.status.active') : t('users.status.inactive')}
        </Tag>
      ),
    },
    {
      title: t('users.columns.createdAt'),
      dataIndex: 'createdAt',
      valueType: 'datetime',
    },
    {
      title: t('users.columns.actions'),
      key: 'actions',
      width: 110,
      render: (_, record) => (
        <Button
          type="link"
          size="small"
          icon={<EyeOutlined />}
          onClick={() => setDetailUserId(record.id)}
        >
          {t('users.actions.viewDetail')}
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
            {t('users.title')}
          </Typography.Title>
          <Typography.Text type="secondary">
            {t('users.subtitle')}
          </Typography.Text>
        </div>

        <Space wrap>
          <Input.Search
            allowClear
            placeholder={t('users.searchPlaceholder')}
            style={{ width: 260 }}
            onSearch={(val) => {
              setKeyword(val.trim());
              setPage(1);
            }}
          />
          <Button icon={<ReloadOutlined />} onClick={() => void mutate()}>
            {t('users.refreshButton')}
          </Button>
          <Button icon={<UploadOutlined />} onClick={() => setImportOpen(true)}>
            {t('users.importButton')}
          </Button>
          <Button
            icon={<DownloadOutlined />}
            loading={exporting}
            onClick={() => void handleExport()}
          >
            {t('users.exportButton')}
          </Button>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setCreateOpen(true)}
          >
            {t('users.createButton')}
          </Button>
        </Space>
      </div>

      {error && (
        <Alert
          type="error"
          message={t('users.fetchError')}
          showIcon
          style={{ marginBottom: 16 }}
        />
      )}

      <AppTable<UserDto>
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

      <UserFormModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        onCreated={() => void mutate()}
      />

      <UserImportModal
        open={importOpen}
        onClose={() => setImportOpen(false)}
        onImported={() => void mutate()}
      />

      <UserDetailDrawer
        userId={detailUserId}
        onClose={() => setDetailUserId(null)}
      />
    </div>
  );
}
