import { Link } from 'react-router'
import { useWishlistStore } from '../../store/wishlistStore'
import { useCartStore } from '../../store/cartStore'
import type { Product } from '../../types'
import { Heart, Star } from 'lucide-react'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { toggleItem, isWishlisted } = useWishlistStore()
  const { addItem } = useCartStore()
  const wishlisted = isWishlisted(product.id)

  return (
    <article className="group relative bg-surface rounded-xl overflow-hidden luxury-shadow border border-outline-variant transition-all hover:-translate-y-1">
      <Link to={`/product/${product.id}`}>
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            src={product.image}
            alt={product.name}
          />
          <button
            onClick={(e) => { e.preventDefault(); toggleItem(product) }}
            className={`absolute top-sm right-sm p-2 bg-white/80 backdrop-blur-sm rounded-full transition-colors ${
              wishlisted ? 'text-error' : 'text-primary hover:bg-white'
            }`}
          >
            <Heart size={20} fill={wishlisted ? "currentColor" : "none"} className={wishlisted ? "text-error" : "text-primary"} />
          </button>
          {product.badge && (
            <div className="absolute bottom-sm left-sm bg-secondary text-white px-2 py-1 font-label-sm text-[10px] uppercase tracking-tighter">
              {product.badge}
            </div>
          )}
        </div>
      </Link>
      <div className="p-md text-center">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-headline-md text-[18px] text-primary mb-xs">{product.name}</h3>
        </Link>
        <div className="flex justify-center gap-xs mb-xs">
          {product.colors.map((color, i) => (
            <span key={i} className="w-3 h-3 rounded-full ring-1 ring-offset-1 ring-outline" style={{ backgroundColor: color }} />
          ))}
        </div>
        <div className="flex items-center justify-center gap-xs mb-base">
          <div className="flex text-secondary-fixed-dim text-sm">
            {[1, 2, 3, 4].map((star) => (
              <Star key={star} size={16} className="text-secondary-fixed-dim" fill="currentColor" />
            ))}
            <Star size={16} className="text-secondary-fixed-dim" fill={product.rating >= 4.5 ? "currentColor" : "none"} />
          </div>
          <span className="font-label-sm text-[11px] text-on-surface-variant">({product.rating})</span>
        </div>
        <div className="flex items-baseline justify-center gap-base mb-md">
          <span className="font-bold text-secondary text-headline-md">{product.price.toLocaleString()} MAD</span>
          {product.originalPrice && (
            <span className="font-label-sm text-on-surface-variant line-through">{product.originalPrice.toLocaleString()} MAD</span>
          )}
        </div>
        <button
          onClick={() => addItem(product)}
          className="w-full py-3 bg-primary text-on-primary font-label-md text-label-md uppercase tracking-widest hover:bg-primary-container transition-all active:scale-[0.98]"
        >
          Add to Cart
        </button>
      </div>
    </article>
  )
}
