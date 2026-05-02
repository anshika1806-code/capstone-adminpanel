import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Sales from './pages/Sales';
import Products from './pages/Products';
import Reports from './pages/Reports';
import { Bell, Search } from 'lucide-react';

function AppContent() {
  const [activePage, setActivePage] = useState('dashboard');
  const { currentUser } = useAuth();

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard': return <Dashboard />;
      case 'users': return <Users />;
      case 'sales': return <Sales />;
      case 'products': return <Products />;
      case 'reports': return <Reports />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 overflow-hidden">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex h-20 items-center justify-between border-b border-slate-800 bg-slate-950 px-6 shadow-sm">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-white capitalize">{activePage}</h1>
            <p className="text-sm text-slate-400">Insights, activity, and controls for your workspace.</p>
          </div>
          <div className="flex flex-1 items-center justify-end gap-4">
            <div className="relative hidden lg:block">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                placeholder="Search anything..."
                className="w-80 rounded-3xl border border-slate-800 bg-slate-950/90 py-3 pl-12 pr-5 text-sm text-slate-100 outline-none transition focus:border-sky-500"
              />
            </div>
            <button className="inline-flex h-12 w-12 items-center justify-center rounded-3xl border border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800">
              <Bell className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 rounded-3xl border border-slate-800 bg-slate-900 px-4 py-2">
              <div className="text-right">
                <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Signed in as</p>
                <p className="text-sm font-semibold text-white">{currentUser.name}</p>
              </div>
              <img src={currentUser.avatar} alt={currentUser.name} className="h-12 w-12 rounded-3xl object-cover ring-2 ring-slate-700" />
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-auto p-6 sm:p-8 bg-slate-950">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}