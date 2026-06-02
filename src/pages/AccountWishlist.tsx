import { Link, Navigate } from 'react-router'
import { useAuthStore } from '../store/authStore'
import { useWishlistStore } from '../store/wishlistStore'
import ProductCard from '../components/ui/ProductCard'
import { useTranslation } from 'react-i18next'
import { LayoutGrid, Receipt, Heart, Settings } from 'lucide-react'

export default function AccountWishlist() {
  const { isAuthenticated } = useAuthStore()
  const { items } = useWishlistStore()
  const { t } = useTranslation()

  if (!isAuthenticated) return <Navigate to="/auth" replace />

  return (
    <div className="max-w-container-max mx-auto px-gutter py-lg">
      <h1 className="font-headline-lg text-headline-lg text-primary mb-lg">{t('account.title')}</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
        <aside className="space-y-1">
          {[
            { label: t('account.dashboard'), href: '/account', icon: 'grid_view' },
            { label: t('account.orders'), href: '/account/orders', icon: 'receipt_long' },
            { label: t('account.wishlist'), href: '/account/wishlist', icon: 'favorite', active: true },
            { label: t('account.settings'), href: '/account/settings', icon: 'settings' },
          ].map((item) => (
            <Link key={item.href} to={item.href} className={`flex items-center gap-3 px-4 py-3 rounded-lg font-label-md transition-colors ${item.active ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'}`}>
              {item.icon === 'grid_view' ? <LayoutGrid size={24} /> : item.icon === 'receipt_long' ? <Receipt size={24} /> : item.icon === 'favorite' ? <Heart size={24} /> : item.icon === 'settings' ? <Settings size={24} /> : null}
              {item.label}
            </Link>
          ))}
        </aside>

        <div className="md:col-span-3">
          {items.length === 0 ? (
            <div className="text-center py-xl">
              <Heart size={64} className="text-outline mb-4" />
              <h2 className="font-headline-md text-primary mb-2">{t('account.emptyWishlist')}</h2>
              <p className="text-body-md text-on-surface-variant mb-6">{t('account.emptyWishlistDesc')}</p>
              <Link to="/shop" className="inline-block bg-primary text-on-primary px-6 py-3 rounded-lg font-label-md uppercase">{t('account.exploreCollection')}</Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-md">
              {items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
