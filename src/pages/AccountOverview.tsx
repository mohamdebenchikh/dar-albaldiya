import { Link, Navigate } from 'react-router'
import { useAuthStore } from '../store/authStore'
import { useWishlistStore } from '../store/wishlistStore'
import { useTranslation } from 'react-i18next'
import { LayoutGrid, Receipt, Heart, Settings, LogOut, User } from 'lucide-react'

export default function AccountOverview() {
  const { user, isAuthenticated, logout } = useAuthStore()
  const { items: wishlisted } = useWishlistStore()
  const { t } = useTranslation()

  if (!isAuthenticated) return <Navigate to="/auth" replace />

  return (
    <div className="max-w-container-max mx-auto px-gutter py-lg">
      <h1 className="font-headline-lg text-headline-lg text-primary mb-lg">{t('account.title')}</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
        <aside className="space-y-1">
          {[
            { label: t('account.dashboard'), href: '/account', icon: 'grid_view', active: true },
            { label: t('account.orders'), href: '/account/orders', icon: 'receipt_long' },
            { label: t('account.wishlist'), href: '/account/wishlist', icon: 'favorite' },
            { label: t('account.settings'), href: '/account/settings', icon: 'settings' },
          ].map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-label-md transition-colors ${
                item.active ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'
              }`}
            >
              {item.icon === 'grid_view' ? <LayoutGrid size={24} /> : item.icon === 'receipt_long' ? <Receipt size={24} /> : item.icon === 'favorite' ? <Heart size={24} /> : item.icon === 'settings' ? <Settings size={24} /> : null}
              {item.label}
            </Link>
          ))}
          <button onClick={logout} className="flex items-center gap-3 px-4 py-3 rounded-lg font-label-md text-on-surface-variant hover:bg-surface-container hover:text-error transition-colors w-full">
            <LogOut size={24} />
            {t('account.signOut')}
          </button>
        </aside>

        <div className="md:col-span-3 space-y-lg">
          <div className="bg-surface-container-low p-lg rounded-xl border border-outline-variant">
            <div className="flex items-center gap-4 mb-lg">
              <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center">
                <User size={32} />
              </div>
              <div>
                <h2 className="font-headline-md text-primary">{user?.name}</h2>
                <p className="text-body-md text-on-surface-variant">{user?.email}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
            <Link to="/account/orders" className="bg-surface-container-low p-lg rounded-xl border border-outline-variant hover:border-secondary transition-all">
              <Receipt size={32} className="text-secondary mb-2" />
              <h3 className="font-headline-md text-primary">{t('account.orders')}</h3>
              <p className="font-label-sm text-on-surface-variant">{t('account.trackOrders')}</p>
            </Link>
            <Link to="/account/wishlist" className="bg-surface-container-low p-lg rounded-xl border border-outline-variant hover:border-secondary transition-all">
              <Heart size={32} className="text-secondary mb-2" />
              <h3 className="font-headline-md text-primary">{t('account.wishlist')} ({wishlisted.length})</h3>
              <p className="font-label-sm text-on-surface-variant">{t('account.savedPieces')}</p>
            </Link>
            <Link to="/account/settings" className="bg-surface-container-low p-lg rounded-xl border border-outline-variant hover:border-secondary transition-all">
              <Settings size={32} className="text-secondary mb-2" />
              <h3 className="font-headline-md text-primary">{t('account.settings')}</h3>
              <p className="font-label-sm text-on-surface-variant">{t('account.managePrefs')}</p>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
