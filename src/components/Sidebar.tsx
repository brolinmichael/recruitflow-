import Link from 'next/link';
import { LayoutDashboard, Users, Briefcase, BarChart2, Settings, Calendar } from 'lucide-react';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Calendar', path: '/calendar', icon: Calendar },
    { name: 'Jobs', path: '/jobs', icon: Briefcase },
    { name: 'Candidates', path: '/candidates', icon: Users },
    { name: 'Reports', path: '/reports', icon: BarChart2 },
  ];

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>AI</div>
        <span className={styles.logoText}>RecruitFlow</span>
      </div>
      
      <nav className={styles.nav}>
        {navItems.map((item) => (
          <Link href={item.path} key={item.name} className={styles.navLink}>
            <item.icon size={20} className={styles.navIcon} />
            {item.name}
          </Link>
        ))}
      </nav>

      <div className={styles.footer}>
        <Link href="#" className={styles.navLink}>
          <Settings size={20} className={styles.navIcon} />
          Settings
        </Link>
      </div>
    </aside>
  );
}
