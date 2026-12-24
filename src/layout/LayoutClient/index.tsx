import { Outlet } from 'react-router-dom';
import { LandingHeader } from '../../components/client/LandingHeader';
import { LandingFooter } from '../../components/client/LandingFooter';
import '../../styles/landing.css';

export function LayoutClient() {
  return (
    <div className="lp-page" id="top">
      <LandingHeader />
      <main>
        <Outlet />
      </main>
      <LandingFooter />
    </div>
  );
}
