import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

function Sidebar() {
  const pages = [
    { path: '/', label: 'Главная' },
    { path: '/use-debounce', label: 'UseDebounce' },
    // Здесь можно добавлять новые страницы
  ];

  return (
    <aside className={styles.sidebar}>
      <nav className={styles.nav}>
        <ul className={styles.navList}>
          {pages.map((page) => (
            <li key={page.path} className={styles.navItem}>
              <NavLink
                to={page.path}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                }
              >
                {page.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}

export default Sidebar;

