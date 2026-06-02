import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

export default function Heritage() {
  const { t } = useTranslation()
  return (
    <div className="max-w-container-max mx-auto px-gutter py-lg">
      <section className="text-center mb-xl">
        <span className="inline-block py-1 px-3 bg-secondary-container text-on-secondary-container rounded-full text-label-sm uppercase tracking-widest mb-4">
          {t('heritage.badge')}
        </span>
        <h1 className="font-display-lg text-display-lg text-primary mb-4">{t('heritage.title')}</h1>
        <p className="text-body-lg text-on-surface-variant max-w-2xl mx-auto">
          {t('heritage.desc')}
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-xl mb-xl">
        <div className="relative h-[500px] rounded-2xl overflow-hidden group">
          <img
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg2LXE49-sQJ2Sk3rCw_oH5SGVO3RgSq-sw3CR2uLD7OULFcyHniFs6Mh1HPnmoqqF259SDq8ufD13ZFP1a4qLVWD76jswUiognm3sWhVitLoAsm-BfdYD0EO1nlSPnR2uzqicI_zhYl0lmqyPTopAr6V-Qp-fybywdoxzxwX3SNakqkJEkNYITvC7bb6KFqOu5Wd4XAFqmCeRUjv2ny70znsz-VnU7LyLSM7P2HKirZiVefTpOhQaFk90isW4_j3oAHlIlPGpvyU"
            alt="Artisan"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
          <div className="absolute bottom-8 left-8 text-white">
            <h2 className="font-headline-lg text-headline-lg mb-2">{t('heritage.artisanTouch')}</h2>
            <p className="opacity-80">{t('heritage.artisanTouchDesc')}</p>
          </div>
        </div>

        <div className="flex flex-col justify-center space-y-md">
          <h2 className="font-headline-lg text-headline-lg text-primary">{t('heritage.craftsmanship')}</h2>
          <p className="text-body-md text-on-surface-variant">
            {t('heritage.craftsmanshipP1')}
          </p>
          <p className="text-body-md text-on-surface-variant">
            {t('heritage.craftsmanshipP2')}
          </p>
          <div className="grid grid-cols-3 gap-md pt-md">
            {[
              { number: '200+', label: t('heritage.yearsHeritage') },
              { number: '50+', label: t('heritage.masterArtisans') },
              { number: '100%', label: t('heritage.handcrafted') },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-md bg-surface-container-low rounded-xl">
                <p className="font-display-lg text-display-lg text-secondary">{stat.number}</p>
                <p className="font-label-sm text-on-surface-variant uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="py-xl bg-surface-container-low rounded-2xl px-lg mb-xl">
        <h2 className="font-headline-lg text-headline-lg text-primary text-center mb-xl">{t('heritage.process')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
          {[
            { step: '01', title: t('heritage.step1Title'), desc: t('heritage.step1Desc') },
            { step: '02', title: t('heritage.step2Title'), desc: t('heritage.step2Desc') },
            { step: '03', title: t('heritage.step3Title'), desc: t('heritage.step3Desc') },
            { step: '04', title: t('heritage.step4Title'), desc: t('heritage.step4Desc') },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center mx-auto mb-4 font-headline-lg">{item.step}</div>
              <h3 className="font-headline-md text-primary mb-2">{item.title}</h3>
              <p className="text-body-md text-on-surface-variant">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="text-center">
        <Link to="/shop" className="inline-block bg-primary text-on-primary px-8 py-4 rounded-lg font-label-md uppercase tracking-widest hover:bg-primary-container transition-all">
          {t('heritage.exploreCollection')}
        </Link>
      </div>
    </div>
  )
}
