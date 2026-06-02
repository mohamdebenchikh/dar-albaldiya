import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router'
import { useCartStore } from '../store/cartStore'
import Input from '../components/ui/Input'
import Select from '../components/ui/Select'
import { User, MapPin, Truck, ShieldCheck } from 'lucide-react'

interface ShippingForm {
  fullName: string
  phone: string
  email: string
  street: string
  city: string
  region: string
  postalCode: string
  country: string
}

export default function CheckoutShipping() {
  const navigate = useNavigate()
  const { items, getSubtotal } = useCartStore()
  const { register, handleSubmit, formState: { errors } } = useForm<ShippingForm>()
  const { t } = useTranslation()

  const cities = ['Casablanca', 'Rabat', 'Fes', 'Marrakech', 'Tangier', 'Agadir', 'Meknes', 'Oujda'].map((c) => ({ value: c, label: c }))

  const onSubmit = (data: ShippingForm) => {
    sessionStorage.setItem('shipping', JSON.stringify(data))
    navigate('/checkout/payment')
  }

  if (items.length === 0) {
    return (
      <div className="max-w-container-max mx-auto px-gutter py-xl text-center">
        <h1 className="font-headline-lg text-primary mb-4">Your cart is empty</h1>
        <Link to="/shop" className="text-secondary underline">Shop now</Link>
      </div>
    )
  }

  return (
    <div className="max-w-container-max mx-auto px-gutter py-xl relative">
      <div className="zellige-pattern absolute inset-0 pointer-events-none" />

      <div className="flex flex-col items-center mb-xl">
        <h1 className="font-headline-lg text-headline-lg text-primary mb-lg">{t('checkout.title')}</h1>
        <div className="flex items-center w-full max-w-2xl justify-between relative">
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-outline-variant -z-10" />
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold shadow-md">1</div>
            <span className="mt-2 font-label-md text-label-md text-primary">{t('checkout.shipping')} / التوصيل</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center font-bold border border-outline-variant">2</div>
            <span className="mt-2 font-label-md text-label-md text-on-surface-variant">{t('checkout.payment')} / الدفع</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-surface-container text-on-surface-variant flex items-center justify-center font-bold border border-outline-variant">3</div>
            <span className="mt-2 font-label-md text-label-md text-on-surface-variant">{t('checkout.confirmation')} / التأكيد</span>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
          <div className="lg:col-span-8 space-y-lg">
            <section className="bg-surface-container-lowest p-lg border border-outline-variant rounded-xl shadow-sm">
              <h2 className="font-headline-md text-headline-md text-primary mb-md flex items-center gap-sm">
                <User size={24} />
                {t('checkout.contactInfo')} / معلومات الاتصال
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div className="md:col-span-2">
                  <Input label={t('checkout.fullName')} placeholder="Amina Al-Fassi" registration={register('fullName', { required: 'Required' })} error={errors.fullName?.message} />
                </div>
                <Input label={t('checkout.phoneNumber')} placeholder="+212 600-000000" registration={register('phone', { required: 'Required' })} error={errors.phone?.message} />
                <Input label={t('checkout.email')} type="email" placeholder="amina@example.ma" registration={register('email', { required: 'Required' })} error={errors.email?.message} />
              </div>
            </section>

            <section className="bg-surface-container-lowest p-lg border border-outline-variant rounded-xl shadow-sm">
              <h2 className="font-headline-md text-headline-md text-primary mb-md flex items-center gap-sm">
                <MapPin size={24} />
                {t('checkout.deliveryAddress')} / عنوان التوصيل
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
                <div className="md:col-span-2">
                  <Input label={t('checkout.streetAddress')} placeholder="123 Boulevard d'Anfa" registration={register('street', { required: 'Required' })} error={errors.street?.message} />
                </div>
                <Select label={t('checkout.city')} options={cities} registration={register('city', { required: 'Required' })} error={errors.city?.message} />
                <Input label={t('checkout.region')} placeholder="Casablanca-Settat" registration={register('region', { required: 'Required' })} error={errors.region?.message} />
                <Input label={t('checkout.postalCode')} placeholder="20000" registration={register('postalCode', { required: 'Required' })} error={errors.postalCode?.message} />
                <Input label={t('checkout.country')} value="Morocco" disabled className="bg-surface-variant opacity-75" registration={register('country', { value: 'Morocco' })} />
              </div>
            </section>

            <section className="bg-surface-container-lowest p-lg border border-outline-variant rounded-xl shadow-sm">
              <h2 className="font-headline-md text-headline-md text-primary mb-md flex items-center gap-sm">
                <Truck size={24} />
                {t('checkout.shippingMethod')} / طريقة الشحن
              </h2>
              <div className="space-y-sm">
                {[
                  { label: t('checkout.standard'), desc: t('checkout.standardDesc'), price: 'Free' },
                  { label: t('checkout.express'), desc: t('checkout.expressDesc'), price: '30 MAD' },
                  { label: t('checkout.sameDay'), desc: t('checkout.sameDayDesc'), price: '50 MAD' },
                ].map((method) => (
                  <label key={method.label} className="flex items-center justify-between p-md border border-outline-variant rounded-lg cursor-pointer hover:border-secondary transition-all">
                    <div className="flex items-center gap-md">
                      <input type="radio" name="shipping" className="w-5 h-5 text-primary focus:ring-secondary border-outline" defaultChecked={method.price === 'Free'} />
                      <div>
                        <span className="block font-label-md text-primary">{method.label}</span>
                        <span className="block text-label-sm text-on-surface-variant">{method.desc}</span>
                      </div>
                    </div>
                    <span className="font-bold text-secondary">{method.price}</span>
                  </label>
                ))}
              </div>
            </section>

            <div className="flex justify-end pt-md">
              <button type="submit" className="bg-primary text-on-primary px-xl py-md rounded-lg font-label-md uppercase tracking-widest hover:opacity-90 transition-all shadow-md active:scale-95">
                {t('checkout.continueToPayment')}
              </button>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-32 space-y-md">
            <div className="bg-surface-container p-lg border border-outline-variant rounded-xl shadow-sm overflow-hidden relative">
              <div className="zellige-pattern absolute inset-0 pointer-events-none" />
              <h2 className="font-headline-md text-headline-md text-primary mb-md border-b border-outline-variant pb-sm">Order Summary</h2>
              <div className="space-y-md mb-lg">
                {items.map((item) => (
                  <div key={`${item.product.id}-${item.size}`} className="flex gap-sm">
                    <div className="w-20 h-24 bg-surface rounded-lg border border-outline-variant flex-shrink-0 overflow-hidden shadow-sm">
                      <img className="w-full h-full object-cover" src={item.product.image} alt={item.product.name} />
                    </div>
                    <div className="flex-grow">
                      <span className="block font-label-md text-primary">{item.product.name}</span>
                      <span className="block text-label-sm text-on-surface-variant">Size: {item.size} × {item.quantity}</span>
                      <span className="block font-bold text-secondary mt-1">{(item.product.price * item.quantity).toLocaleString()} MAD</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-sm pt-md border-t border-outline-variant">
                <div className="flex justify-between text-body-md text-on-surface-variant">
                  <span>Subtotal</span>
                  <span>{getSubtotal().toLocaleString()} MAD</span>
                </div>
                <div className="flex justify-between text-body-md text-on-surface-variant">
                  <span>{t('checkout.shipping')}</span>
                  <span className="text-secondary">Free</span>
                </div>
                <div className="flex justify-between font-headline-md text-headline-md text-primary pt-sm">
                  <span>Total</span>
                  <span>{getSubtotal().toLocaleString()} MAD</span>
                </div>
              </div>
              <div className="mt-lg flex items-center gap-sm p-sm bg-surface-container-low rounded-lg border border-outline-variant text-label-sm text-on-surface-variant">
                <ShieldCheck size={24} className="text-secondary" />
                Authenticity Guaranteed & Secure Payment
              </div>
            </div>
          </aside>
        </div>
      </form>
    </div>
  )
}
