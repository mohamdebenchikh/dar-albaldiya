import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router'
import { useCartStore } from '../store/cartStore'
import Input from '../components/ui/Input'
import { CreditCard } from 'lucide-react'

interface PaymentForm {
  cardNumber: string
  cardName: string
  expiry: string
  cvv: string
}

export default function CheckoutPayment() {
  const navigate = useNavigate()
  const { items, getSubtotal, clearCart } = useCartStore()
  const { register, handleSubmit, formState: { errors } } = useForm<PaymentForm>()
  const { t } = useTranslation()

  const onSubmit = (data: PaymentForm) => {
    sessionStorage.setItem('payment', JSON.stringify(data))
    const orderId = 'DB-' + Date.now().toString(36).toUpperCase()
    sessionStorage.setItem('orderId', orderId)
    clearCart()
    navigate('/checkout/confirmation')
  }

  if (items.length === 0) {
    return (
      <div className="max-w-container-max mx-auto px-gutter py-xl text-center">
        <h1 className="font-headline-lg text-primary mb-4">No items to checkout</h1>
        <Link to="/shop" className="text-secondary underline">Shop now</Link>
      </div>
    )
  }

  return (
    <div className="max-w-container-max mx-auto px-gutter py-xl relative">
      <div className="flex flex-col items-center mb-xl">
        <h1 className="font-headline-lg text-headline-lg text-primary mb-lg">{t('checkout.title')}</h1>
        <div className="flex items-center w-full max-w-2xl justify-between relative">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-outline-variant -z-10" />
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold shadow-md">✓</div>
            <span className="mt-2 font-label-md text-label-md text-on-surface-variant">{t('checkout.shipping')}</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold shadow-md">2</div>
            <span className="mt-2 font-label-md text-label-md text-primary">{t('checkout.payment')} / الدفع</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center font-bold border border-outline-variant">3</div>
            <span className="mt-2 font-label-md text-label-md text-on-surface-variant">{t('checkout.confirmation')}</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
          <div className="lg:col-span-8 space-y-lg">
            <section className="bg-surface-container-lowest p-lg border border-outline-variant rounded-xl shadow-sm">
              <h2 className="font-headline-md text-headline-md text-primary mb-md flex items-center gap-sm">
                <CreditCard size={24} />
                {t('checkout.paymentMethod')} / طريقة الدفع
              </h2>

              <div className="flex gap-3 mb-md">
                {['Visa', 'Mastercard', 'CMI'].map((method) => (
                  <label key={method} className="flex items-center gap-2 p-3 border border-outline-variant rounded-lg cursor-pointer hover:border-secondary">
                    <input type="radio" name="payment-method" className="text-primary" defaultChecked={method === 'Visa'} />
                    <span className="font-label-md">{method}</span>
                  </label>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div className="md:col-span-2">
                  <Input label={t('checkout.cardNumber')} placeholder="1234 5678 9012 3456" registration={register('cardNumber', { required: 'Required', minLength: { value: 16, message: 'Invalid card' } })} error={errors.cardNumber?.message} />
                </div>
                <div className="md:col-span-2">
                  <Input label={t('checkout.nameOnCard')} placeholder="AMINA AL-FASSI" registration={register('cardName', { required: 'Required' })} error={errors.cardName?.message} />
                </div>
                <Input label={t('checkout.expiryDate')} placeholder="MM/YY" registration={register('expiry', { required: 'Required', pattern: { value: /^\d{2}\/\d{2}$/, message: 'MM/YY' } })} error={errors.expiry?.message} />
                <Input label={t('checkout.cvv')} type="password" placeholder="•••" registration={register('cvv', { required: 'Required', minLength: { value: 3, message: 'Invalid' } })} error={errors.cvv?.message} />
              </div>
            </section>

            <div className="flex justify-between pt-md">
              <Link to="/checkout/shipping" className="border border-primary text-primary px-xl py-md rounded-lg font-label-md uppercase hover:bg-primary hover:text-on-primary transition-all">
                {t('checkout.backToShipping')}
              </Link>
              <button type="submit" className="bg-primary text-on-primary px-xl py-md rounded-lg font-label-md uppercase tracking-widest hover:opacity-90 transition-all shadow-md active:scale-95">
                {t('checkout.placeOrder', { price: getSubtotal().toLocaleString() })} {t('common.MAD')}
              </button>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-32">
            <div className="bg-surface-container p-lg border border-outline-variant rounded-xl shadow-sm">
              <h2 className="font-headline-md text-headline-md text-primary mb-md border-b border-outline-variant pb-sm">Order Summary</h2>
              {items.map((item) => (
                <div key={`${item.product.id}-${item.size}`} className="flex gap-sm mb-3">
                  <div className="w-16 h-20 bg-surface rounded border border-outline-variant flex-shrink-0 overflow-hidden">
                    <img className="w-full h-full object-cover" src={item.product.image} alt={item.product.name} />
                  </div>
                  <div className="flex-grow">
                    <span className="block font-label-md text-primary text-sm">{item.product.name}</span>
                    <span className="block text-label-sm text-on-surface-variant">×{item.quantity}</span>
                    <span className="block font-bold text-secondary">{(item.product.price * item.quantity).toLocaleString()} MAD</span>
                  </div>
                </div>
              ))}
              <div className="space-y-sm pt-md border-t border-outline-variant">
                <div className="flex justify-between text-body-md text-on-surface-variant">
                  <span>Subtotal</span>
                  <span>{getSubtotal().toLocaleString()} MAD</span>
                </div>
                <div className="flex justify-between font-headline-md text-headline-md text-primary pt-sm">
                  <span>Total</span>
                  <span>{getSubtotal().toLocaleString()} MAD</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </form>
    </div>
  )
}
