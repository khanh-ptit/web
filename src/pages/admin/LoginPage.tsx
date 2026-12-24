import { Button, Card, Form, Input, Typography } from 'antd';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { ROUTES } from '../../config/routes.config';
import { useAdminTranslate } from '../../hooks/useTranslate';
import { LanguageSwitcher } from '../../components/common/LanguageSwitcher';
import { ThemeSwitcher } from '../../components/common/ThemeSwitcher';
import '../../styles/admin.css';

export function LoginPage() {
  const navigate = useNavigate();
  const { t } = useAdminTranslate();

  const onFinish = () => {
    navigate(ROUTES.ADMIN.ROOT);
  };

  return (
    <main className="admin-login-page">
      <Card className="admin-login-card">
        <div className="admin-login-header">
          <Typography.Title level={3} style={{ margin: 0 }}>
            {t('login.title')}
          </Typography.Title>
          <div className="flex-row-gap">
            <ThemeSwitcher />
            <LanguageSwitcher />
          </div>
        </div>
        <Typography.Paragraph type="secondary" style={{ marginBottom: 24 }}>
          {t('login.subtitle')}
        </Typography.Paragraph>

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item
            name="username"
            label={t('login.usernameLabel')}
            rules={[{ required: true, message: t('login.usernameRequired') }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder={t('login.usernamePlaceholder')}
              size="large"
            />
          </Form.Item>
          <Form.Item
            name="password"
            label={t('login.passwordLabel')}
            rules={[{ required: true, message: t('login.passwordRequired') }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="••••••"
              size="large"
            />
          </Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            block
            style={{ marginBottom: 12 }}
          >
            {t('login.submit')}
          </Button>
        </Form>

        <div style={{ textAlign: 'center' }}>
          <Link to={ROUTES.HOME} className="admin-login-back">
            {t('login.backToLanding')}
          </Link>
        </div>
      </Card>
    </main>
  );
}
