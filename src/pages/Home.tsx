import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { products, categories } from '../data/products'
import { useCartStore } from '../store/cartStore'
import type { Product } from '../types'
import { Quote } from 'lucide-react'

const featuredProducts = products.slice(0, 4)
const bestSellers = products.slice(4, 6)

function ProductCardHome({ product }: { product: Product }) {
  const { t } = useTranslation()
  const { addItem } = useCartStore()
  return (
    <div className="group flex flex-col bg-surface p-sm rounded-lg premium-shadow">
      <Link to={`/product/${product.id}`}>
        <div className="relative overflow-hidden aspect-[3/4] mb-md rounded-md">
          <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={product.image} alt={product.name} />
        </div>
      </Link>
      <div className="text-center">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-headline-md text-[18px] mb-1">{product.name}</h3>
        </Link>
        <p className="font-label-md text-secondary font-bold mb-4">{product.price.toLocaleString()} {t('common.MAD')}</p>
        <button onClick={() => addItem(product)} className="w-full py-sm bg-primary text-on-primary rounded-md font-label-md uppercase tracking-wider hover:bg-primary-container transition-colors">
          {t('productCard.addToCart')}
        </button>
      </div>
    </div>
  )
}

export default function Home() {
  const { t } = useTranslation()
  return (
    <>
      <section className="relative w-full min-h-[70vh] md:h-[870px] overflow-hidden flex items-center">
        <img
          className="absolute inset-0 w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_75C6LP0vwkHR5QAQxkP8ASfXdZKiUs8gQEPGIT06YLS0yQODabt-8XL7NFQ0VO66Q1jUgP0tnEWXk7Sfu-Bmh4gyHlYvRqDwQHIB_rAfPQtkZw5wK9-JcU7U1tTJSRbWoRVg-Kl6Jj0jpwOAOmkDt7NrInbWcB0b72GiA2t5LCsrxl_Zx7a1Hz0CGl5dJxvPivtw0-ceLPebcSmxY5n6gYJhLp_Wfp8y7DP7_SrMbw78g7w5FRSzT40SCggWvewigOmt57nyh1I"
          alt="Hero"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/60 via-primary/20 to-transparent" />
        <div className="relative w-full max-w-container-max mx-auto px-gutter">
          <div className="max-w-2xl text-white">
            <h2 className="font-headline-lg text-[28px] md:text-[42px] leading-tight mb-2 drop-shadow-md">{t('home.heroSubtitle')}</h2>
            <h1 className="font-display-lg text-[36px] md:text-display-lg mb-4 md:mb-6 leading-tight drop-shadow-lg">{t('home.heroTitle')}</h1>
            <p className="font-body-lg text-body-lg mb-6 md:mb-8 opacity-90">{t('home.heroDesc')}</p>
            <Link to="/shop" className="inline-block bg-secondary-container text-on-secondary-container px-xl py-md rounded-lg font-label-md uppercase tracking-widest hover:bg-secondary-fixed-dim transition-all transform hover:-translate-y-1 premium-shadow">
              {t('home.shopNow')}
            </Link>
          </div>
        </div>
      </section>

      <section className="py-xl bg-surface-bright relative" id="collections">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="flex justify-between items-end mb-lg">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-xs">{t('home.discoverCollections')}</h2>
              <div className="w-24 h-1 bg-secondary" />
            </div>
            <Link to="/shop" className="font-label-md text-label-md text-secondary flex items-center gap-xs hover:gap-md transition-all">
              {t('home.exploreAll')}
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            {[
              { name: 'Caftan', desc: 'The epitome of traditional grace', img: categories[1].image },
              { name: 'Takchita', desc: 'Majestic layers for grand occasions', img: categories[2].image },
              { name: 'Djellaba', desc: 'Modern comfort meets artisan heritage', img: categories[3].image },
            ].map((item) => (
              <Link key={item.name} to={`/shop?category=${item.name}`} className="group relative overflow-hidden aspect-[3/4] block">
                <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src={item.img} alt={item.name} />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-md">
                  <h3 className="font-headline-md text-headline-md text-surface mb-base transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">{item.name}</h3>
                  <p className="font-body-md text-body-md text-surface-variant opacity-0 group-hover:opacity-100 transition-all delay-100 duration-500">{item.desc}</p>
                  <span className="mt-md font-label-md text-label-md text-secondary-fixed-dim border-b border-secondary-fixed-dim pb-1 opacity-0 group-hover:opacity-100 transition-all delay-200">{t('home.shopNow')}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-xl bg-surface-container-low relative" id="shop">
        <div className="zellige-pattern absolute inset-0" />
        <div className="relative z-10 max-w-container-max mx-auto px-gutter">
          <div className="text-center mb-xl">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-2">{t('home.newArrivals')}</h2>
            <p className="font-body-md text-on-surface-variant italic">{t('home.newArrivalsDesc')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
            {featuredProducts.map((product) => (
              <ProductCardHome key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-xl text-center">
            <Link to="/shop" className="border border-primary text-primary px-lg py-sm rounded-lg font-label-md hover:bg-primary hover:text-white transition-all inline-block">
              {t('home.exploreAll')}
            </Link>
          </div>
        </div>
      </section>

      <section className="w-full py-xl bg-primary text-white overflow-hidden relative">
        <div className="absolute inset-x-0 top-0 h-4 zellige-pattern opacity-20" />
        <div className="absolute inset-x-0 bottom-0 h-4 zellige-pattern opacity-20" />
        <div className="max-w-container-max mx-auto px-gutter flex flex-col md:flex-row items-center gap-xl">
          <div className="flex-1 text-center md:text-left">
            <span className="font-label-md tracking-widest uppercase opacity-70 mb-base block">{t('home.summerEvent')}</span>
            <h2 className="font-display-lg text-display-lg mb-md leading-tight">{t('home.saleTitle')}</h2>
            <p className="font-body-lg mb-lg opacity-80">{t('home.saleDesc')}</p>
            <Link to="/shop?sale=true" className="inline-block bg-secondary-container text-on-secondary-container px-lg py-md rounded-lg font-label-md uppercase">
              {t('home.shopSale')}
            </Link>
          </div>
          <div className="flex-1 relative">
            <div className="absolute -inset-4 border border-secondary/30 rounded-xl" />
            <img className="w-full h-80 object-cover rounded-lg shadow-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDwR_tJd8jnM6ltD1IfYOti8EC0zrb3jaV-92pBQYs9DkzfhvEndQ_h-EKc9YXHpXvXZGBETupjT5pHYG0LNHrO1ZkH9Jv_uRyloI2k3aKJcG7l5jepVi0GlI1nqJFe5maEnH5tHo7GOdi5gw4L7Egi3YMqAnlE3vD033jIgmJczOPvgrOjtkpsc7iCaoVZ38o8Vmrhpcx8yLBsE2-rU7aplyxXgVGpOj6XbY9buZIhGMYC98-hBSs0L8oceUb75JZvF12hzwqHq6E" alt="Sale" />
          </div>
        </div>
      </section>

      <section className="py-xl bg-surface">
        <div className="max-w-container-max mx-auto px-gutter">
          <h2 className="font-headline-lg text-headline-lg text-primary text-center mb-xl">{t('home.bestSellers')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            {bestSellers.map((product, i) => (
              <div key={product.id} className="relative group overflow-hidden rounded-xl h-[500px]">
                <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" src={product.image} alt={product.name} />
                <div className={`absolute inset-0 bg-gradient-to-t ${i === 0 ? 'from-primary/80' : 'from-secondary/80'} via-transparent to-transparent`} />
                <div className="absolute bottom-0 left-0 p-lg text-white">
                  <h3 className="font-headline-md text-headline-md mb-2">{i === 0 ? t('home.lallaCollection') : t('home.dailyElegance')}</h3>
                  <p className="font-body-md mb-md opacity-90">{i === 0 ? t('home.lallaDesc') : t('home.dailyDesc')}</p>
                  <Link to={`/product/${product.id}`} className="font-label-md uppercase border-b border-white pb-1 hover:text-secondary transition-colors">
                    {t('home.viewDetails')}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-xl bg-surface-container">
        <div className="max-w-container-max mx-auto px-gutter text-center">
          <Quote size={48} className="text-secondary mb-md" />
          <div className="flex flex-col md:flex-row gap-lg">
            {[
              { quote: '"The quality of the embroidery on my Caftan is breathtaking. You can truly feel the history and love in every stitch."', name: 'Lina K.', location: 'Casablanca, Morocco' },
              { quote: '"Exceptional service and timely delivery to Paris. The fit is perfect, following the traditional measurements beautifully."', name: 'Sarah B.', location: 'Paris, France' },
              { quote: '"Dar Al-Baldiya managed to capture the soul of Morocco in a modern garment. I\'ve never received so many compliments."', name: 'Nadia M.', location: 'Dubai, UAE' },
            ].map((testimonial) => (
              <div key={testimonial.name} className="flex-1 bg-surface p-lg rounded-xl shadow-sm border border-outline-variant">
                <p className="font-body-md text-on-surface-variant italic mb-md">{testimonial.quote}</p>
                <div className="font-label-md text-primary font-bold">{testimonial.name}</div>
                <div className="font-label-sm text-outline">{testimonial.location}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-xl bg-surface">
        <div className="max-w-3xl mx-auto px-gutter">
          <div className="relative border-2 border-secondary p-xl rounded-xl text-center overflow-hidden">
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-primary -translate-x-2 -translate-y-2 opacity-50" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-primary translate-x-2 translate-y-2 opacity-50" />
            <h2 className="font-headline-lg text-headline-lg text-primary mb-md">{t('home.joinHeritage')}</h2>
            <p className="font-body-md text-on-surface-variant mb-lg">{t('home.joinDesc')}</p>
            <form className="flex flex-col sm:flex-row gap-base max-w-md mx-auto">
              <div className="flex-grow jbs-inset bg-surface-container-low border border-outline-variant rounded-md overflow-hidden">
                <input className="w-full px-md py-sm bg-transparent border-none focus:ring-0 text-on-surface" placeholder={t('home.emailPlaceholder')} type="email" />
              </div>
              <button className="bg-primary text-on-primary px-lg py-sm rounded-md font-label-md uppercase tracking-wider hover:bg-primary-container transition-all">{t('home.subscribe')}</button>
            </form>
            <p className="mt-md font-label-sm text-outline opacity-70">{t('home.privacy')}</p>
          </div>
        </div>
      </section>
    </>
  )
}
