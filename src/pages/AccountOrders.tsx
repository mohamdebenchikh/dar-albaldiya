import { Link, Navigate } from 'react-router'
import { useAuthStore } from '../store/authStore'
import { useTranslation } from 'react-i18next'
import { LayoutGrid, Receipt, Heart, Settings } from 'lucide-react'

const sampleOrders = [
  { id: 'DB-A1B2C3', date: '2024-12-15', status: 'Delivered', total: 3600, items: 2 },
  { id: 'DB-X9Y8Z7', date: '2025-01-20', status: 'In Production', total: 4500, items: 1 },
  { id: 'DB-M4N5P6', date: '2025-02-01', status: 'Shipped', total: 2800, items: 1 },
]

export default function AccountOrders() {
  const { isAuthenticated } = useAuthStore()
  const { t } = useTranslation()
  if (!isAuthenticated) return <Navigate to="/auth" replace />

  return (
    <div className="max-w-container-max mx-auto px-gutter py-lg">
      <h1 className="font-headline-lg text-headline-lg text-primary mb-lg">{t('account.title')}</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
        <aside className="space-y-1">
          {[
            { label: t('account.dashboard'), href: '/account', icon: 'grid_view' },
            { label: t('account.orders'), href: '/account/orders', icon: 'receipt_long', active: true },
            { label: t('account.wishlist'), href: '/account/wishlist', icon: 'favorite' },
            { label: t('account.settings'), href: '/account/settings', icon: 'settings' },
          ].map((item) => (
            <Link key={item.href} to={item.href} className={`flex items-center gap-3 px-4 py-3 rounded-lg font-label-md transition-colors ${item.active ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'}`}>
              {item.icon === 'grid_view' ? <LayoutGrid size={24} /> : item.icon === 'receipt_long' ? <Receipt size={24} /> : item.icon === 'favorite' ? <Heart size={24} /> : item.icon === 'settings' ? <Settings size={24} /> : null}
              {item.label}
            </Link>
          ))}
        </aside>

        <div className="md:col-span-3 space-y-md">
          {sampleOrders.map((order) => (
            <div key={order.id} className="bg-surface-container-low p-lg rounded-xl border border-outline-variant flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
              <div>
                <p className="font-label-sm text-on-surface-variant uppercase tracking-widest">{t('account.order')}</p>
                <p className="font-headline-md text-primary">{order.id}</p>
                <p className="font-label-sm text-on-surface-variant">{order.date}</p>
              </div>
              <div className="text-right">
                <span className={`inline-block px-3 py-1 rounded-full font-label-sm text-[11px] uppercase tracking-wider ${
                  order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                  order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                  'bg-secondary-fixed text-on-secondary-fixed'
                }`}>
                  {order.status === 'Delivered' ? t('account.delivered') : order.status === 'Shipped' ? t('account.shipped') : t('account.inProduction')}
                </span>
                <p className="font-label-md text-secondary mt-2">{order.total.toLocaleString()} MAD</p>
                <p className="font-label-sm text-on-surface-variant">{order.items} {t('account.items')}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
