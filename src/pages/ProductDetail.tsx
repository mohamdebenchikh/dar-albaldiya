import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { useParams, Link } from 'react-router'
import { products } from '../data/products'
import { useCartStore } from '../store/cartStore'
import { useWishlistStore } from '../store/wishlistStore'
import StarRating from '../components/ui/StarRating'
import { ChevronRight, Heart, ShieldCheck } from 'lucide-react'

export default function ProductDetail() {
  const { t } = useTranslation()
  const { id } = useParams()
  const product = products.find((p) => p.id === id)
  const { addItem } = useCartStore()
  const { toggleItem, isWishlisted } = useWishlistStore()
  const [selectedSize, setSelectedSize] = useState('M')
  const [selectedColor, setSelectedColor] = useState('')
  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <div className="max-w-container-max mx-auto px-gutter py-xl text-center">
        <h1 className="font-headline-lg text-primary mb-4">{t('product.notFound')}</h1>
        <Link to="/shop" className="text-secondary underline">{t('product.backToShop')}</Link>
      </div>
    )
  }

  const wishlisted = isWishlisted(product.id)
  const activeColor = selectedColor || product.colors[0]

  return (
    <div className="max-w-container-max mx-auto px-gutter py-lg">
      <nav aria-label="Breadcrumb" className="flex items-center gap-xs font-label-sm text-label-sm text-on-surface-variant mb-base">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={16} />
        <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
        <ChevronRight size={16} />
        <span className="text-secondary font-bold">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-xl">
        <div className="relative">
          <div className="absolute -inset-4 border border-secondary/20 rounded-2xl -z-10 translate-x-4 translate-y-4" />
          <img className="w-full h-[600px] object-cover rounded-2xl shadow-2xl" src={product.image} alt={product.name} />
          {product.badge && (
            <div className="absolute top-4 left-4 bg-secondary text-white px-3 py-1 font-label-sm uppercase tracking-tighter rounded">
              {product.badge}
            </div>
          )}
        </div>

        <div className="space-y-md">
          <span className="inline-block py-1 px-3 bg-secondary-container text-on-secondary-container rounded-full text-label-sm uppercase tracking-widest">
            {product.category}
          </span>
          <h1 className="font-display-lg text-display-lg text-primary">{product.name}</h1>

          <div className="flex items-center gap-3">
            <StarRating rating={product.rating} />
            <span className="font-label-sm text-on-surface-variant">({product.reviewCount} {t('product.reviews')})</span>
          </div>

          <div className="flex items-baseline gap-4">
            <span className="font-headline-lg text-headline-lg text-secondary">{product.price.toLocaleString()} {t('common.MAD')}</span>
            {product.originalPrice && (
              <span className="font-body-md text-on-surface-variant line-through">{product.originalPrice.toLocaleString()} {t('common.MAD')}</span>
            )}
          </div>

          <p className="text-body-lg text-on-surface-variant">{product.description}</p>

          <div className="border-t border-outline-variant pt-md">
            <h4 className="font-label-md uppercase text-on-surface-variant mb-3">{t('product.color')}</h4>
            <div className="flex gap-3">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-10 h-10 rounded-full border-2 transition-all ${
                    activeColor === color ? 'border-primary scale-110' : 'border-white shadow-sm'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          <div className="border-t border-outline-variant pt-md">
            <h4 className="font-label-md uppercase text-on-surface-variant mb-3">{t('product.size')}</h4>
            <div className="flex gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 border rounded-lg font-label-md transition-all ${
                    selectedSize === size
                      ? 'bg-primary text-on-primary border-primary'
                      : 'border-outline text-on-surface-variant hover:border-primary'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-outline-variant pt-md">
            <h4 className="font-label-md uppercase text-on-surface-variant mb-3">{t('product.quantity')}</h4>
            <div className="flex items-center border border-outline rounded-full w-max">
              <button className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              <span className="w-10 text-center font-label-md">{quantity}</span>
              <button className="w-10 h-10 flex items-center justify-center text-on-surface-variant hover:text-primary" onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
          </div>

          <div className="flex gap-4 pt-md">
            <button
              onClick={() => {
                for (let i = 0; i < quantity; i++) addItem(product, selectedSize, activeColor)
              }}
              className="flex-1 bg-primary text-on-primary px-8 py-4 rounded-lg font-label-md uppercase tracking-widest hover:bg-primary-container transition-all hover:scale-[1.02] shadow-lg"
            >
              {t('product.addToCartPrice', { price: (product.price * quantity).toLocaleString() })}
            </button>
            <button
              onClick={() => toggleItem(product)}
              className={`px-4 py-4 rounded-lg border transition-all ${
                wishlisted ? 'bg-error text-white border-error' : 'border-outline-variant text-primary hover:bg-surface-container'
              }`}
            >
              <Heart fill={wishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="flex items-center gap-2 p-3 bg-surface-container-low rounded-lg text-label-sm text-on-surface-variant">
            <ShieldCheck size={24} className="text-secondary" />
            {t('product.authenticity')}
          </div>
        </div>
      </div>

      <section className="mt-xl py-xl border-t border-outline-variant">
        <h2 className="font-headline-lg text-headline-lg text-primary text-center mb-xl">{t('product.related')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
          {products.filter((p) => p.id !== product.id).slice(0, 4).map((p) => (
            <Link key={p.id} to={`/product/${p.id}`} className="group">
              <div className="relative overflow-hidden aspect-[3/4] mb-md rounded-lg">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={p.image} alt={p.name} />
              </div>
              <h3 className="font-headline-md text-[16px] text-center">{p.name}</h3>
              <p className="text-secondary font-bold text-center">{p.price.toLocaleString()} {t('common.MAD')}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
