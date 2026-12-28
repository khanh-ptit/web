import { Layout, Menu, Button, Typography } from 'antd';
import {
  DashboardOutlined,
  ShoppingCartOutlined,
  AppstoreOutlined,
  UserOutlined,
  FileTextOutlined,
  HistoryOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import { Outlet, useLocation, useNavigate, Link } from 'react-router-dom';
import { APP_CONFIG } from '../../config/app.config';
import { ROUTES } from '../../config/routes.config';
import { useAdminTranslate } from '../../hooks/useTranslate';
import { LanguageSwitcher } from '../../components/common/LanguageSwitcher';
import { ThemeSwitcher } from '../../components/common/ThemeSwitcher';
import '../../styles/admin.css';

const { Header, Sider, Content } = Layout;

export function LayoutAdmin() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useAdminTranslate();

  const menuItems = [
    {
      key: ROUTES.ADMIN.ROOT,
      icon: <DashboardOutlined />,
      label: t('menu.dashboard'),
    },
    {
      key: ROUTES.ADMIN.ORDERS,
      icon: <ShoppingCartOutlined />,
      label: t('menu.orders'),
    },
    {
      key: ROUTES.ADMIN.ITEMS,
      icon: <AppstoreOutlined />,
      label: t('menu.items'),
    },
    { key: ROUTES.ADMIN.USERS, icon: <UserOutlined />, label: t('menu.users') },
    {
      key: ROUTES.ADMIN.IMPORT_HISTORY,
      icon: <HistoryOutlined />,
      label: t('menu.importHistory'),
    },
    {
      key: ROUTES.ADMIN.REPORTS,
      icon: <FileTextOutlined />,
      label: t('menu.reports'),
    },
  ];

  return (
    <Layout className="admin-shell">
      <Sider theme="light" width={230} className="admin-sider">
        <div className="admin-brand">
          <Link to={ROUTES.HOME}>
            {APP_CONFIG.appName} {t('brandSuffix')}
          </Link>
        </div>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{ borderRight: 0, paddingTop: 8 }}
        />
      </Sider>

      <Layout className="admin-main">
        <Header className="admin-header">
          <Typography.Text strong>{t('headerTitle')}</Typography.Text>
          <div className="flex-row-gap">
            <ThemeSwitcher />
            <LanguageSwitcher />
            <Button
              icon={<LogoutOutlined />}
              onClick={() => navigate(ROUTES.ADMIN.LOGIN)}
            >
              {t('logout')}
            </Button>
          </div>
        </Header>

        <Content className="admin-content">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
