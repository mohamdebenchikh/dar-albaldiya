import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Camera, TrendingUp, Clapperboard, Play, Pin, MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="bg-brand-burgundy text-surface overflow-hidden relative">
      <div className="absolute inset-0 zellige-pattern-footer pointer-events-none" />
      <div className="max-w-container-max mx-auto px-gutter py-xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-lg mb-xl">
          <div className="space-y-md">
            <h2 className="font-display-lg text-headline-lg text-brand-gold">Dar Al-Baldiya</h2>
            <p className="font-headline-md text-headline-md text-brand-gold italic" dir="rtl">{t('footer.tagline')}</p>
            <p className="font-body-md text-body-md text-surface-variant leading-relaxed opacity-90">
              {t('footer.desc')}
            </p>
            <div className="flex flex-wrap gap-sm pt-base">
              {['photo_camera', 'social_leaderboard', 'video_library', 'play_arrow', 'push_pin'].map((icon) => (
                <a key={icon} className="social-btn w-10 h-10 rounded-full border border-brand-gold/50 flex items-center justify-center text-brand-gold transition-all duration-300" href="#">
                  {icon === "photo_camera" ? <Camera size={20} /> : icon === "social_leaderboard" ? <TrendingUp size={20} /> : icon === "video_library" ? <Clapperboard size={20} /> : icon === "play_arrow" ? <Play size={20} /> : icon === "push_pin" ? <Pin size={20} /> : null}
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col space-y-md">
            <h3 className="font-label-md text-label-md text-brand-gold uppercase tracking-[0.2em] border-b border-brand-gold/20 pb-base inline-block self-start">{t('footer.collections')}</h3>
            <ul className="space-y-sm font-body-md text-surface-variant">
              {[
                { label: t('footer.shopAll'), href: '/shop' },
                { label: t('footer.newArrivals'), href: '/shop?sort=newest' },
                { label: t('footer.bestSellers'), href: '/shop?sort=bestsellers' },
                { label: t('footer.sale'), href: '/shop?sale=true' },
                { label: t('footer.sizeGuide'), href: '/size-guide' },
                { label: t('footer.lookbook'), href: '#' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className={`hover:text-brand-gold transition-colors duration-300 ${item.label === t('footer.sale') ? 'text-on-tertiary-container' : ''}`}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col space-y-md">
            <h3 className="font-label-md text-label-md text-brand-gold uppercase tracking-[0.2em] border-b border-brand-gold/20 pb-base inline-block self-start">{t('footer.support')}</h3>
            <ul className="space-y-sm font-body-md text-surface-variant">
              {[
                { label: t('footer.trackOrder'), href: '/account/orders' },
                { label: t('footer.returns'), href: '#' },
                { label: t('footer.shippingInfo'), href: '#' },
                { label: t('footer.contactUs'), href: '/contact' },
                { label: t('footer.faq'), href: '#' },
                { label: t('footer.storeLocator'), href: '#' },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="hover:text-brand-gold transition-colors duration-300">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-md">
            <h3 className="font-label-md text-label-md text-brand-gold uppercase tracking-[0.2em] border-b border-brand-gold/20 pb-base inline-block self-start">{t('footer.insider')}</h3>
            <p className="font-body-md text-surface-variant">{t('footer.insiderDesc')}</p>
            <form className="flex flex-col gap-sm">
              <div className="relative group">
                <input className="w-full bg-surface text-brand-burgundy px-md py-sm rounded-none border-none focus:ring-2 focus:ring-brand-gold placeholder:text-outline/60 font-body-md" placeholder={t('footer.emailPlaceholder')} type="email" />
              </div>
              <button className="w-full bg-brand-gold text-brand-burgundy font-label-md py-sm uppercase tracking-widest hover:bg-surface transition-colors duration-500 active:opacity-80" type="submit">
                {t('footer.subscribe')}
              </button>
            </form>
            <div className="pt-md space-y-sm border-t border-brand-gold/10">
              {[
                { icon: 'location_on', text: t('footer.address') },
                { icon: 'phone', text: t('footer.phone') },
                { icon: 'mail', text: t('footer.email') },
              ].map((item) => (
                <div key={item.icon} className="flex items-center gap-sm font-body-md text-surface-variant opacity-80">
                  {item.icon === "location_on" ? <MapPin size={14} className="text-brand-gold" /> : item.icon === "phone" ? <Phone size={14} className="text-brand-gold" /> : item.icon === "mail" ? <Mail size={14} className="text-brand-gold" /> : null}
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="zellige-divider mb-md" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-md font-label-sm text-surface-variant/70 uppercase tracking-widest">
          <div className="flex flex-col items-center md:items-start gap-xs">
            <span className="font-body-md" dir="rtl">{t('footer.copyrightAr')}</span>
            <span>{t('footer.copyright')}</span>
          </div>
          <div className="flex gap-md items-center grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            <span className="font-bold border border-surface-variant px-2 rounded-sm text-[10px]">Visa</span>
            <span className="font-bold border border-surface-variant px-2 rounded-sm text-[10px]">MC</span>
            <span className="font-bold border border-surface-variant px-2 rounded-sm text-[10px]">CMI</span>
          </div>
          <div className="flex gap-md">
            <a className="hover:text-brand-gold transition-colors" href="#">{t('footer.privacy')}</a>
            <a className="hover:text-brand-gold transition-colors" href="#">{t('footer.terms')}</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
