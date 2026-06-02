import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { useCartStore } from '../store/cartStore'
import { ShoppingBag, Trash2, ArrowRight } from 'lucide-react'

export default function Cart() {
  const { t } = useTranslation()
  const { items, removeItem, updateQuantity, getSubtotal } = useCartStore()

  if (items.length === 0) {
    return (
      <div className="max-w-container-max mx-auto px-gutter py-xl text-center">
        <ShoppingBag size={80} className="text-outline mb-4" />
        <h1 className="font-headline-lg text-headline-lg text-primary mb-4">{t('cart.empty')}</h1>
        <p className="text-body-md text-on-surface-variant mb-8">{t('cart.emptyDesc')}</p>
        <Link to="/shop" className="inline-block bg-primary text-on-primary px-8 py-4 rounded-lg font-label-md uppercase">
          {t('cart.shopNow')}
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-container-max mx-auto px-gutter py-lg">
      <div className="flex items-center justify-between mb-lg">
        <h1 className="font-headline-lg text-headline-lg text-primary">{t('cart.title')}</h1>
        <span className="font-body-md text-on-surface-variant">{items.length} {t('cart.items')}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        <div className="lg:col-span-2 space-y-md">
          {items.map((item) => (
            <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex gap-md bg-surface-container-low p-md rounded-lg border border-outline-variant">
              <Link to={`/product/${item.product.id}`} className="w-24 h-32 flex-shrink-0">
                <img className="w-full h-full object-cover rounded" src={item.product.image} alt={item.product.name} />
              </Link>
              <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <Link to={`/product/${item.product.id}`}>
                      <h3 className="font-headline-md !text-[18px] text-on-surface">{item.product.name}</h3>
                    </Link>
                    <p className="font-label-sm text-on-surface-variant mt-1">{t('cart.sizeColor', { size: item.size, color: item.color })}</p>
                  </div>
                  <button onClick={() => removeItem(item.product.id, item.size, item.color)} className="text-on-surface-variant hover:text-error transition-colors">
                    <Trash2 size={24} />
                  </button>
                </div>
                <div className="flex justify-between items-center mt-4">
                  <div className="flex items-center border border-outline rounded-full">
                    <button className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary" onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}>-</button>
                    <span className="w-8 text-center font-label-md">{item.quantity}</span>
                    <button className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary" onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}>+</button>
                  </div>
                  <span className="font-headline-md text-secondary">{(item.product.price * item.quantity).toLocaleString()} {t('common.MAD')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-surface-container-low p-lg rounded-xl border border-outline-variant h-fit sticky top-48">
          <h2 className="font-headline-md text-headline-md text-primary mb-md border-b border-outline-variant pb-sm">{t('cart.orderSummary')}</h2>
          <div className="space-y-3 mb-md">
            <div className="flex justify-between text-body-md">
              <span className="text-on-surface-variant">{t('cart.subtotal')}</span>
              <span>{getSubtotal().toLocaleString()} {t('common.MAD')}</span>
            </div>
            <div className="flex justify-between text-body-md">
              <span className="text-on-surface-variant">{t('cart.shipping')}</span>
              <span className="text-secondary">{t('cart.free')}</span>
            </div>
          </div>
          <div className="flex justify-between font-headline-md text-headline-md text-primary pt-sm border-t border-outline-variant mb-lg">
            <span>{t('cart.total')}</span>
            <span>{getSubtotal().toLocaleString()} {t('common.MAD')}</span>
          </div>
          <Link to="/checkout/shipping" className="w-full bg-secondary text-on-secondary py-4 font-label-md uppercase tracking-widest flex items-center justify-center gap-3 group hover:bg-on-secondary-container transition-all rounded-lg">
            <span>{t('cart.proceedToCheckout')}</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link to="/shop" className="w-full border border-primary text-primary py-4 font-label-md uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all flex items-center justify-center rounded-lg mt-3">
            {t('cart.continueShopping')}
          </Link>
          <p className="text-center text-[11px] text-on-surface-variant/60 mt-4 uppercase tracking-tighter">
            {t('cart.freeShippingNote')}
          </p>
        </div>
      </div>
    </div>
  )
}
