import { Card, Col, Row, Statistic, Typography } from 'antd';
import { useAdminTranslate } from '../../hooks/useTranslate';

export function DashboardPage() {
  const { t } = useAdminTranslate();

  return (
    <div>
      <Typography.Title level={3} style={{ marginTop: 0 }}>
        {t('dashboard.title')}
      </Typography.Title>
      <Typography.Paragraph type="secondary">
        {t('dashboard.description')}
      </Typography.Paragraph>

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title={t('dashboard.stats.services')}
              value={4}
              valueStyle={{ color: 'var(--color-primary)' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic
              title={t('dashboard.stats.cdc')}
              value="PG + Mongo"
              valueStyle={{ color: 'var(--color-secondary)' }}
            />
          </Card>
        </Col>
        <Col xs={24} sm={8}>
          <Card>
            <Statistic title={t('dashboard.stats.storage')} value="AWS S3" />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
