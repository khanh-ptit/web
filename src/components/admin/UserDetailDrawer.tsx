import { Alert, Descriptions, Drawer, Spin, Tag } from 'antd';
import { useUserDetail } from '../../hooks/useUsers';
import { useAdminTranslate } from '../../hooks/useTranslate';
import { DateText } from '../common/DateText';

interface UserDetailDrawerProps {
  userId: number | null;
  onClose: () => void;
}

export function UserDetailDrawer({ userId, onClose }: UserDetailDrawerProps) {
  const { t } = useAdminTranslate();
  const { data, error, isLoading } = useUserDetail(userId);

  return (
    <Drawer
      open={userId !== null}
      title={t('users.detail.title')}
      width={460}
      onClose={onClose}
    >
      {isLoading && (
        <div style={{ textAlign: 'center', padding: 32 }}>
          <Spin />
        </div>
      )}

      {error && (
        <Alert type="error" message={t('users.detail.loadError')} showIcon />
      )}

      {data && (
        <Descriptions column={1} bordered size="small">
          <Descriptions.Item label={t('users.columns.id')}>
            {data.id}
          </Descriptions.Item>
          <Descriptions.Item label={t('users.columns.name')}>
            {data.name}
          </Descriptions.Item>
          <Descriptions.Item label={t('users.columns.username')}>
            {data.username}
          </Descriptions.Item>
          <Descriptions.Item label={t('users.columns.email')}>
            {data.email}
          </Descriptions.Item>
          <Descriptions.Item label={t('users.columns.phone')}>
            {data.phone}
          </Descriptions.Item>
          <Descriptions.Item label={t('users.columns.status')}>
            <Tag color={data.status === 1 ? 'green' : 'default'}>
              {data.status === 1
                ? t('users.status.active')
                : t('users.status.inactive')}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label={t('users.columns.createdAt')}>
            <DateText value={data.createdAt} showTime />
          </Descriptions.Item>
          <Descriptions.Item label={t('users.detail.updatedAt')}>
            <DateText value={data.updatedAt} showTime />
          </Descriptions.Item>
        </Descriptions>
      )}
    </Drawer>
  );
}
