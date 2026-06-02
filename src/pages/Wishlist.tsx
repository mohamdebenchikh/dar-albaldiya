import { useWishlistStore } from '../store/wishlistStore'
import ProductCard from '../components/ui/ProductCard'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Heart } from 'lucide-react'

export default function Wishlist() {
  const { items } = useWishlistStore()
  const { t } = useTranslation()

  if (items.length === 0) {
    return (
      <div className="max-w-container-max mx-auto px-gutter py-xl text-center">
        <Heart size={80} className="text-outline mb-4" />
        <h1 className="font-headline-lg text-headline-lg text-primary mb-4">{t('wishlist.empty')}</h1>
        <p className="text-body-md text-on-surface-variant mb-8">{t('wishlist.emptyDesc')}</p>
        <Link to="/shop" className="inline-block bg-primary text-on-primary px-8 py-4 rounded-lg font-label-md uppercase">
          {t('cart.shopNow')}
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-container-max mx-auto px-gutter py-lg">
      <h1 className="font-headline-lg text-headline-lg text-primary mb-lg">{t('wishlist.title')}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}
