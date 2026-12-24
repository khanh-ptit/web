import { useState } from 'react';
import { Alert, Button, Input, Space, Tag, Typography } from 'antd';
import { EyeOutlined, PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import { useUsersList } from '../../hooks/useUsers';
import { useAdminTranslate } from '../../hooks/useTranslate';
import type { UserDto } from '../../services/admin/user.service';
import { AppTable, type AppColumnType } from '../../components/admin/AppTable';
import { UserFormModal } from '../../components/admin/UserFormModal';
import { UserDetailDrawer } from '../../components/admin/UserDetailDrawer';

export function UsersPage() {
  const { t } = useAdminTranslate();
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [keyword, setKeyword] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [detailUserId, setDetailUserId] = useState<number | null>(null);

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

      <UserDetailDrawer
        userId={detailUserId}
        onClose={() => setDetailUserId(null)}
      />
    </div>
  );
}
