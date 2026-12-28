import type { RouteObject } from 'react-router-dom';
import { ROUTES } from '../config/routes.config';
import { LayoutClient } from '../layout/LayoutClient';
import { LayoutAdmin } from '../layout/LayoutAdmin';
import { LandingPage } from '../pages/client/LandingPage';
import { LoginPage } from '../pages/admin/LoginPage';
import { DashboardPage } from '../pages/admin/DashboardPage';
import { UsersPage } from '../pages/admin/UsersPage';
import { ImportHistoryPage } from '../pages/admin/ImportHistoryPage';

export const routes: RouteObject[] = [
  {
    path: ROUTES.HOME,
    element: <LayoutClient />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
    ],
  },
  {
    path: ROUTES.ADMIN.LOGIN,
    element: <LoginPage />,
  },
  {
    path: ROUTES.ADMIN.ROOT,
    element: <LayoutAdmin />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: 'users',
        element: <UsersPage />,
      },
      {
        path: 'import-history',
        element: <ImportHistoryPage />,
      },
      {
        path: '*',
        element: <DashboardPage />,
      },
    ],
  },
];
