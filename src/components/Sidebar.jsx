import { Home, Users2, BarChart3, Box, FileText, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const menuItems = [
  { icon: Home, label: 'Dashboard', path: 'dashboard' },
  { icon: Users2, label: 'Users', path: 'users' },
  { icon: BarChart3, label: 'Sales', path: 'sales' },
  { icon: Box, label: 'Products', path: 'products' },
  { icon: FileText, label: 'Reports', path: 'reports' },
];

export default function Sidebar({ activePage, setActivePage }) {
  const { currentUser, switchRole, isAdmin } = useAuth();

  return (
    <aside className="w-80 bg-slate-950 border-r border-slate-800 flex flex-col h-screen">
      <div className="px-8 py-8 border-b border-slate-800">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-sky-500 text-white shadow-sm">
            A
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Anshika</p>
            <h1 className="text-xl font-semibold text-white">Analytics Portal</h1>
          </div>
        </div>
        <p className="text-sm text-slate-400">Manage insights, users and reports from one place.</p>
      </div>

      <div className="px-6 py-5 border-b border-slate-800">
        <div className="flex rounded-3xl border border-slate-800 bg-slate-900 p-1 text-sm text-slate-300">
          <button
            onClick={() => switchRole('admin')}
            className={`flex-1 rounded-3xl px-4 py-2 transition ${currentUser.role === 'admin' ? 'bg-sky-600 text-white' : 'hover:bg-slate-800'}`}>
            ADMIN
          </button>
          <button
            onClick={() => switchRole('user')}
            className={`flex-1 rounded-3xl px-4 py-2 transition ${currentUser.role === 'user' ? 'bg-sky-600 text-white' : 'hover:bg-slate-800'}`}>
            USER
          </button>
        </div>
      </div>

    
      <nav className="flex-1 px-4 py-8 space-y-2">
        {menuItems.map((item) => {
          if (!isAdmin && ['users', 'reports'].includes(item.path)) return null;
          const Icon = item.icon;
          const isActive = activePage === item.path;

          return (
            <button
              key={item.path}
              onClick={() => setActivePage(item.path)}
              className={`flex w-full items-center gap-4 rounded-3xl px-6 py-4 text-left text-sm font-medium transition ${
                isActive ? 'bg-slate-800 text-white shadow-sm' : 'text-slate-400 hover:bg-slate-900 hover:text-white'
              }`}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-slate-300">
                <Icon className="h-5 w-5" />
              </span>
              {item.label}
            </button>
          );
        })}
      </nav>


      <div className="px-6 py-6 border-t border-slate-800">
        <div className="flex items-center gap-3 rounded-3xl border border-slate-800 bg-slate-900 p-4">
          <img src={currentUser.avatar} alt={currentUser.name} className="h-14 w-14 rounded-3xl object-cover" />
          <div className="flex-1 min-w-0">
            <p className="truncate text-base font-semibold text-white">{currentUser.name}</p>
            <p className="text-xs text-slate-500">{currentUser.email}</p>
            <p className="mt-2 inline-flex items-center rounded-full bg-slate-800 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-400">
              {currentUser.role}
            </p>
          </div>
          <button
            onClick={() => alert('Logged out successfully!')}
            className="rounded-2xl p-3 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </aside>
  );
}