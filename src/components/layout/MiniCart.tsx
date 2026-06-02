import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useCartStore } from '../../store/cartStore'
import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react'

export default function MiniCart() {
  const { t } = useTranslation()
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal } = useCartStore()

  return (
    <>
      <div
        className={`fixed inset-0 bg-on-background/60 backdrop-blur-sm z-[60] transition-all duration-500 cursor-pointer ${
          isOpen ? 'opacity-100 visible pointer-events-auto' : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={closeCart}
      />
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-[450px] bg-background shadow-2xl z-[70] transform transition-transform duration-500 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="absolute inset-0 zellige-pattern pointer-events-none" />
        <div className="flex items-center justify-between px-md py-md border-b border-outline-variant bg-surface relative z-10">
          <h2 className="font-headline-md text-headline-md text-primary">{t('miniCart.title')}</h2>
          <button className="group flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors" onClick={closeCart}>
            <span className="font-label-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">{t('miniCart.close')}</span>
            <X size={28} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto drawer-scroll p-md space-y-md relative z-10">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag size={64} className="text-outline mb-4" />
              <p className="font-headline-md text-primary">{t('miniCart.empty')}</p>
              <p className="text-body-md text-on-surface-variant mt-2">{t('miniCart.emptyDesc')}</p>
              <Link to="/shop" onClick={closeCart} className="mt-6 bg-primary text-on-primary px-6 py-3 rounded-lg font-label-md uppercase">
                {t('miniCart.shopNow')}
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex gap-md bg-surface-container-low p-sm rounded-lg border border-transparent hover:border-outline-variant transition-all group">
                <div className="w-24 h-32 flex-shrink-0 bg-white rounded overflow-hidden shadow-sm">
                  <img className="w-full h-full object-cover" src={item.product.image} alt={item.product.name} />
                </div>
                <div className="flex-1 flex flex-col justify-between py-1">
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-headline-md !text-[18px] text-on-surface leading-tight">{item.product.name}</h3>
                        <p className="font-label-sm text-on-surface-variant mt-1 uppercase tracking-tight">
                          {t('cart.sizeColor', { size: item.size, color: item.color })}
                        </p>
                      </div>
                      <button onClick={() => removeItem(item.product.id, item.size, item.color)} className="text-on-surface-variant hover:text-error transition-colors">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <div className="flex items-center border border-outline rounded-full px-2">
                      <button className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary" onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}>-</button>
                      <span className="w-6 text-center font-label-md">{item.quantity}</span>
                      <button className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary" onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}>+</button>
                    </div>
                    <span className="font-label-md text-secondary text-lg">{(item.product.price * item.quantity).toLocaleString()} MAD</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-md bg-surface-container-low border-t border-outline-variant relative z-10 shadow-[0_-10px_20px_rgba(0,0,0,0.02)]">
            <div className="flex justify-between items-center mb-md">
              <span className="font-label-md text-on-surface-variant uppercase tracking-widest">{t('miniCart.subtotal')}</span>
              <span className="font-display-lg !text-[28px] text-primary">{getSubtotal().toLocaleString()} {t('common.MAD')}</span>
            </div>
            <div className="space-y-sm">
              <Link to="/checkout/shipping" onClick={closeCart} className="w-full bg-secondary text-on-secondary py-4 font-label-md uppercase tracking-widest flex items-center justify-center gap-3 group hover:bg-on-secondary-container transition-all">
                <span>{t('miniCart.checkout')}</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/cart" onClick={closeCart} className="w-full border border-primary text-primary py-4 font-label-md uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all flex items-center justify-center">
                {t('miniCart.viewCart')}
              </Link>
            </div>
            <p className="text-center text-[11px] text-on-surface-variant/60 mt-4 uppercase tracking-tighter">
              {t('miniCart.freeShipping')}
            </p>
          </div>
        )}
      </div>
    </>
  )
}
