import { useRoutes } from 'react-router-dom';
import { routes } from '../../routes';

export function AllRoutes() {
  const elements = useRoutes(routes);
  return elements;
}
