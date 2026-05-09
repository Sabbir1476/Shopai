import { useEffect, useState } from 'react';
import { DollarSign, Package, ShoppingCart, Users, TrendingUp, AlertCircle } from 'lucide-react';
import { useAppSelector } from '../../hooks/useRedux';
import { analyticsApi } from '../../services/api';
import LoadingSkeleton from '../../components/ui/LoadingSkeleton';

export default function AdminDashboard() {
  const { user } = useAppSelector(s => s.auth);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsApi.getDashboardStats()
      .then(setStats)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const statCards = stats ? [
    { label: 'Total Revenue', value: `$${stats.totalRevenue.toFixed(2)}`, icon: DollarSign, color: 'emerald' },
    { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingCart, color: 'blue' },
    { label: 'Total Products', value: stats.totalProducts, icon: Package, color: 'amber' },
    { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'teal' },
  ] : [];

  const colorMap: Record<string, { bg: string; text: string; iconBg: string }> = {
    emerald: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-600 dark:text-emerald-400', iconBg: 'bg-emerald-100 dark:bg-emerald-900/40' },
    blue: { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-600 dark:text-blue-400', iconBg: 'bg-blue-100 dark:bg-blue-900/40' },
    amber: { bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-600 dark:text-amber-400', iconBg: 'bg-amber-100 dark:bg-amber-900/40' },
    teal: { bg: 'bg-teal-50 dark:bg-teal-900/20', text: 'text-teal-600 dark:text-teal-400', iconBg: 'bg-teal-100 dark:bg-teal-900/40' },
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back, {user?.first_name || 'Admin'}</p>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <LoadingSkeleton key={i} className="h-32" />)}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {statCards.map(card => {
              const colors = colorMap[card.color];
              return (
                <div key={card.label} className={`${colors.bg} rounded-2xl p-5 border border-gray-100 dark:border-gray-700`}>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{card.label}</span>
                    <div className={`p-2 rounded-lg ${colors.iconBg}`}>
                      <card.icon className={`w-5 h-5 ${colors.text}`} />
                    </div>
                  </div>
                  <p className={`text-2xl font-bold ${colors.text}`}>{card.value}</p>
                </div>
              );
            })}
          </div>

          {stats?.pendingOrders > 0 && (
            <div className="flex items-center gap-3 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl">
              <AlertCircle className="w-5 h-5 text-amber-600" />
              <p className="text-sm text-amber-700 dark:text-amber-400 font-medium">{stats.pendingOrders} orders pending processing</p>
            </div>
          )}

          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" /> Recent Orders
            </h2>
            {stats?.recentOrders?.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-500">Order ID</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-500">Date</th>
                      <th className="text-left py-3 px-4 font-medium text-gray-500">Status</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-500">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentOrders.map((order: any) => (
                      <tr key={order.id} className="border-b border-gray-100 dark:border-gray-700/50">
                        <td className="py-3 px-4 text-gray-900 dark:text-white font-medium">#{order.id.slice(0, 8)}</td>
                        <td className="py-3 px-4 text-gray-500">{new Date(order.created_at).toLocaleDateString()}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-0.5 text-xs font-semibold rounded-full capitalize ${
                            order.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                            order.status === 'delivered' ? 'bg-emerald-100 text-emerald-700' :
                            'bg-blue-100 text-blue-700'
                          }`}>{order.status}</span>
                        </td>
                        <td className="py-3 px-4 text-right font-medium text-gray-900 dark:text-white">${Number(order.total).toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No orders yet</p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
