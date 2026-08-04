import { NavLink } from 'react-router-dom';

const NAV = [
  { to: '/train', label: 'Train', icon: '🏋' },
  { to: '/health', label: 'Health', icon: '❤' },
  { to: '/fuel', label: 'Fuel', icon: '🍴' },
  { to: '/groceries', label: 'Groceries', icon: '🛒' },
  { to: '/exercises', label: 'Exercises', icon: '📖' },
  { to: '/stats', label: 'Stats', icon: '📈' },
  { to: '/settings', label: 'Settings', icon: '⚙' }
];

export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="brand">
        <div className="brand-mark">BT</div>
        <div className="brand-name">TRAINING&nbsp;LOG</div>
      </div>

      <nav className="nav">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => (isActive ? 'active' : undefined)}
          >
            <span className="icon" aria-hidden>{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <NavLink to="/export" className="export-link">Export / Import</NavLink>
        <div className="discipline-tag">DISCIPLINE<br />EQUALS<br />FREEDOM</div>
      </div>
    </div>
  );
}
