import { NavLink, Outlet } from 'react-router-dom';
import {
  BarChart3,
  Users,
  Kanban,
  FileText,
  CalendarCheck,
} from 'lucide-react';
import { MESSAGES } from '@/shared/constants/messages';
import styles from './MainLayout.module.css';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: BarChart3, end: true },
  { to: '/leads', label: 'Leads', icon: Users, end: false },
  { to: '/opportunities', label: 'Embudo', icon: Kanban, end: false },
  { to: '/quotes', label: 'Cotizaciones', icon: FileText, end: false },
  { to: '/activities', label: 'Actividades', icon: CalendarCheck, end: false },
];

export function MainLayout() {
  return (
    <div className={styles.shell}>
      <header className={styles.topbar}>
        <div className={styles.brand}>
          <span className={styles.brandTitle}>{MESSAGES.APP.NAME}</span>
        </div>

        <nav className={styles.nav} aria-label="Navegación principal">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
              }
            >
              <Icon size={16} strokeWidth={2} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className={styles.rightCluster}>
          <span className={styles.ownerName}>Ana Morales</span>
          <span className={styles.avatarBox} title="Ana Morales">
            AM
          </span>
        </div>
      </header>

      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
}