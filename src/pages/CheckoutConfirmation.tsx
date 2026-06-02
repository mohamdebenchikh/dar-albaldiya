import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Check, Truck, ShieldCheck, Headphones } from 'lucide-react'

export default function CheckoutConfirmation() {
  const { t } = useTranslation()
  const orderId = sessionStorage.getItem('orderId') || 'DB-UNKNOWN'

  return (
    <div className="max-w-2xl mx-auto px-gutter py-xl text-center">
      <div className="bg-surface-container-lowest p-xl rounded-2xl border border-outline-variant shadow-lg">
        <div className="w-20 h-20 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center mx-auto mb-lg">
          <Check size={40} />
        </div>

        <h1 className="font-display-lg text-display-lg text-primary mb-4">{t('checkout.orderConfirmed')}</h1>
        <p className="font-headline-md text-headline-md text-secondary mb-2">شكرا لك على طلبك</p>
        <p className="text-body-lg text-on-surface-variant mb-lg">{t('checkout.thankYou')}</p>

        <div className="bg-surface-container p-md rounded-xl mb-lg inline-block">
          <p className="font-label-sm text-on-surface-variant uppercase tracking-widest mb-1">{t('checkout.orderReference')}</p>
          <p className="font-headline-lg text-headline-lg text-primary">{orderId}</p>
        </div>

        <p className="text-body-md text-on-surface-variant mb-lg">
          {t('checkout.confirmationEmail')}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/account/orders" className="bg-primary text-on-primary px-8 py-4 rounded-lg font-label-md uppercase tracking-widest hover:bg-primary-container transition-all">
            {t('checkout.trackOrder')}
          </Link>
          <Link to="/shop" className="border border-primary text-primary px-8 py-4 rounded-lg font-label-md uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all">
            {t('checkout.continueShopping')}
          </Link>
        </div>
      </div>

      <div className="mt-xl grid grid-cols-1 md:grid-cols-3 gap-md">
        {[
          { icon: 'local_shipping', title: 'Shipping', desc: '3-5 business days' },
          { icon: 'verified_user', title: 'Authenticity', desc: 'Certificate of authenticity included' },
          { icon: 'support_agent', title: 'Support', desc: '24/7 artisan concierge' },
        ].map((item) => (
          <div key={item.title} className="bg-surface-container-low p-md rounded-xl border border-outline-variant">
            {item.icon === "local_shipping" ? <Truck size={32} className="text-secondary mb-2" /> : item.icon === "verified_user" ? <ShieldCheck size={32} className="text-secondary mb-2" /> : item.icon === "support_agent" ? <Headphones size={32} className="text-secondary mb-2" /> : null}
            <h4 className="font-label-md text-primary">{item.title}</h4>
            <p className="font-label-sm text-on-surface-variant">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
