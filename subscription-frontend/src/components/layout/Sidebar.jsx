import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const LinkItem = ({ to, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `block rounded-md px-3 py-2 text-sm ${
        isActive ? 'bg-slate-100 font-semibold dark:bg-slate-800' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
      }`
    }
  >
    {label}
  </NavLink>
);

export default function Sidebar() {
  const { role } = useAuth();
  return (
    <aside className="hidden w-60 shrink-0 border-r border-slate-200 p-3 dark:border-slate-800 md:block">
      <div className="text-xs uppercase text-slate-500">Navigation</div>
      <div className="mt-2 space-y-1">
        {role === 'admin' ? (
          <>
            <LinkItem to="/admin" label="Overview" />
            <LinkItem to="/admin/plans" label="Manage Plans" />
            <LinkItem to="/admin/discounts" label="Discounts" />
            <LinkItem to="/admin/analytics" label="Analytics" />
          </>
        ) : (
          <>
            <LinkItem to="/dashboard" label="Dashboard" />
            <LinkItem to="/plans" label="Available Plans" />
            <LinkItem to="/subscriptions" label="My Subscription" />
          </>
        )}
      </div>
    </aside>
  );
}

