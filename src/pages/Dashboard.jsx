import { ArrowDownRight, ArrowUpRight, DollarSign, Users2, ShoppingCart, TrendingUp } from 'lucide-react';
import RevenueChart from '../components/Charts/RevenueChart';
import UserGrowthChart from '../components/Charts/UserGrowthChart';
import { useAuth } from '../context/AuthContext';

const badgeStyles = {
  emerald: 'bg-emerald-100 text-emerald-700',
  sky: 'bg-sky-100 text-sky-700',
  orange: 'bg-orange-100 text-orange-700',
  purple: 'bg-purple-100 text-purple-700',
};

const activityColors = {
  user: 'bg-sky-500',
  order: 'bg-emerald-500',
  revenue: 'bg-violet-500',
  role: 'bg-orange-500',
};

export default function Dashboard() {
  const { currentUser } = useAuth();

  const stats = [
    { title: 'Total Revenue', value: '$248,592', change: '+18.2%', color: 'emerald', icon: DollarSign },
    { title: 'Active Users', value: '12,459', change: '+8.4%', color: 'sky', icon: Users2 },
    { title: 'Total Orders', value: '3,284', change: '-2.1%', color: 'orange', icon: ShoppingCart },
    { title: 'Conversion Rate', value: '3.24%', change: '+1.3%', color: 'purple', icon: TrendingUp },
  ];

  const recentActivity = [
    { time: '2 min ago', text: 'New user registered: Sunny Leone', type: 'user' },
    { time: '15 min ago', text: 'Order #3921 completed ($239)', type: 'order' },
    { time: '1 hour ago', text: 'Revenue target reached for April', type: 'revenue' },
    { time: '3 hours ago', text: 'Rahul Verma promoted to Moderator', type: 'role' },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
        <h1 className="text-3xl font-semibold text-white">Welcome back, {currentUser.name.split(' ')[0]}</h1>
        <p className="mt-2 text-slate-400">Review your latest metrics and activity across the dashboard.</p>
      </section>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg transition-transform hover:-translate-y-0.5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.18em] text-slate-500">{stat.title}</p>
                  <p className="mt-4 text-4xl font-semibold text-white">{stat.value}</p>
                </div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${badgeStyles[stat.color]}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className={`mt-6 flex items-center gap-2 text-sm ${stat.change.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
                {stat.change.startsWith('+') ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                {stat.change} this month
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Revenue Trend</h3>
              <p className="text-sm text-slate-400">Last 6 months of performance.</p>
            </div>
            <span className="rounded-full bg-slate-950 px-3 py-1 text-xs uppercase tracking-[0.18em] text-slate-500">Updated weekly</span>
          </div>
          <RevenueChart />
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-white">User Growth</h3>
          <p className="mt-2 text-sm text-slate-400">New account adoption and growth rates.</p>
          <UserGrowthChart />
        </div>
      </div>


      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2 rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
          <div className="mt-6 space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start gap-4 rounded-3xl border border-slate-800 bg-slate-950 p-4">
                <span className={`mt-1 h-2.5 w-2.5 rounded-full ${activityColors[activity.type]}`} />
                <div className="flex-1">
                  <p className="text-sm text-slate-100">{activity.text}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-white">Quick Stats</h3>
          <div className="mt-6 space-y-5">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Total users</p>
              <p className="mt-3 text-3xl font-semibold text-white">12,459</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Monthly revenue</p>
              <p className="mt-3 text-3xl font-semibold text-emerald-400">$248k</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Avg. session</p>
              <p className="mt-3 text-3xl font-semibold text-white">4m 32s</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}