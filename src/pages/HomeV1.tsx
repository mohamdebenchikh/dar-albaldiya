import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { products } from '../data/products'
import { useCartStore } from '../store/cartStore'
import type { Product } from '../types'
import { ChevronDown } from 'lucide-react'

const featuredProducts = products.slice(0, 4)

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

export default function HomeV1() {
  const { t } = useTranslation()
  return (
    <>
      <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBn9Q88e45wVD6RaimVDG7ZnaF6EYe5tOCmA0mOaKecfmafEqoQdawl7roM_JZ7ohSglgs6TWQM1CxY6MFwrhgBDGN6S4HDtCl8-fc_Fch29mgv-F8udagaHTHv5qGjB2Wp2ER7qEmG9SaTckvLwX4mSAtiKilXh-8j65b7tsK1QSWb-hekTTp4EKlzxTMMCpi5mCK414blFBvzTVTr0qfn8tTbsOXjxiyn_FMUWu5GxoIjlHY478LeUuAtI1t7tt8J91ycg4GxfOo"
            alt="Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-primary/20" />
        </div>
        <div className="relative z-10 text-center px-gutter max-w-4xl">
          <span className="font-label-md text-label-md uppercase tracking-[0.3em] text-secondary-fixed block mb-base opacity-90">Dar Al-Baldiya Presents</span>
          <h1 className="font-display-lg text-display-lg md:text-[84px] text-surface mb-md leading-tight">الأصالة المغربية الفاخرة</h1>
          <p className="font-body-lg text-body-lg text-surface-container-low mb-lg max-w-2xl mx-auto opacity-90">Authentic Moroccan Elegance. A legacy of Fassi artistry, woven into the fabric of modern luxury.</p>
          <div className="flex flex-col sm:flex-row gap-md justify-center items-center">
            <Link to="/shop" className="px-xl py-md bg-primary-container text-on-primary-fixed border border-secondary/30 rounded-none font-label-md uppercase tracking-widest hover:bg-secondary hover:text-on-secondary transition-all duration-500 shadow-lg">
              Explore Collection
            </Link>
            <Link to="/heritage" className="px-xl py-md bg-transparent border border-surface text-surface rounded-none font-label-md uppercase tracking-widest hover:bg-surface hover:text-primary transition-all duration-500">
              Our Story
            </Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer">
          <ChevronDown size={36} className="text-surface-variant" />
        </div>
      </section>

      <section className="py-xl bg-surface-bright relative" id="collections">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="flex justify-between items-end mb-lg">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-primary mb-xs">The Curated Souk</h2>
              <div className="w-24 h-1 bg-secondary" />
            </div>
            <Link to="/shop" className="font-label-md text-label-md text-secondary flex items-center gap-xs hover:gap-md transition-all">
              {t('home.exploreAll')}
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            <div className="group relative overflow-hidden aspect-[3/4]">
              <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA_Ho0cwIaLJfcUsPYOGYQwI2mGwyWxlMHgiBB3FL22R0AftiJnV5bt6G3PO28Pijz4VvSaYlsR0MU7RSALfBtPRk3FrY6Tysw0KAFLlCRBj1iIDz7Atp-pb_7zdBsTxm4dByWAbXwe_tEgrhAjUWG8ZdonEdj0BHZhFegGrphFws0T6iXEbiFpy-LmnHqS2vz1jM59E-Qxt98cOBaWx12AkIH1Kea0lM_Zk64Ot753r-4rmq1YUPLDzs5CyMPhz0rHyLqOaMcKWNI" alt="Caftans" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-md">
                <h3 className="font-headline-md text-headline-md text-surface mb-base transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">Caftans</h3>
                <p className="font-body-md text-body-md text-surface-variant opacity-0 group-hover:opacity-100 transition-all delay-100 duration-500">The epitome of traditional grace</p>
                <Link to="/shop?category=Caftan" className="mt-md font-label-md text-label-md text-secondary-fixed-dim border-b border-secondary-fixed-dim pb-1 opacity-0 group-hover:opacity-100 transition-all delay-200">
                  {t('home.shopNow')}
                </Link>
              </div>
            </div>
            <div className="group relative overflow-hidden aspect-[3/4]">
              <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQpasbYOS8W74UnD4VYRw1vdz9uDYuWhFDtJPtmzNSj7ajKK73l4TgZ4oKkZ_qnzxbZJ2Lwq3EUfQR0SXxobmTd5yh9ExFdTVaaMzyH3M68mk26AjdE01gzapvKNcEQfTLLp-2pL8ZnW0t3p2bZPYFTnXeoGgqmwuYQqKu-rKf3E-QjUwk6qHrQK3zHQDyRZmdoBLHgUKMACBkWzTpwqu8V0JvmKqhXSexAou-6-jwRPD8suPatk9MwOJCDCT7GS7vB1RVUHSr2JI" alt="Takchitas" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-md">
                <h3 className="font-headline-md text-headline-md text-surface mb-base transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">Takchitas</h3>
                <p className="font-body-md text-body-md text-surface-variant opacity-0 group-hover:opacity-100 transition-all delay-100 duration-500">Majestic layers for grand occasions</p>
                <Link to="/shop?category=Caftan" className="mt-md font-label-md text-label-md text-secondary-fixed-dim border-b border-secondary-fixed-dim pb-1 opacity-0 group-hover:opacity-100 transition-all delay-200">
                  {t('home.shopNow')}
                </Link>
              </div>
            </div>
            <div className="group relative overflow-hidden aspect-[3/4]">
              <img className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBap9JIh1DwNTHTTJFjtnOCkGmrE-7syqbbF7CwywF4ycpmlPnq83dCMgg6lCXerpBTOO1k1B46ZMjpEWQGdP2X-OEYK5ywR1ti5A9fMjdlKv0sDjI1pRe0l5AhECmc8JpTMuoPCOx69dChmhmOg-KLGA8fp7_Bjw_Ca0-4DtaUEuPPfwBofr6B8PS2-stRdaKN6OG1KyZateGS--_kCtjFLyBY7jh0oWfd9nFHUaNqZjiz9P949DUsWA7pZe1FztRIcAEl4mLexs0" alt="Djellabas" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-md">
                <h3 className="font-headline-md text-headline-md text-surface mb-base transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">Djellabas</h3>
                <p className="font-body-md text-body-md text-surface-variant opacity-0 group-hover:opacity-100 transition-all delay-100 duration-500">Modern comfort meets artisan heritage</p>
                <Link to="/shop?category=Djellaba" className="mt-md font-label-md text-label-md text-secondary-fixed-dim border-b border-secondary-fixed-dim pb-1 opacity-0 group-hover:opacity-100 transition-all delay-200">
                  {t('home.shopNow')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-primary py-32 overflow-hidden">
        <div className="absolute inset-0 zellige-pattern opacity-10 pointer-events-none" />
        <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 lg:grid-cols-2 gap-lg items-center relative z-10">
          <div>
            <span className="font-label-md text-label-md text-secondary-fixed uppercase tracking-widest mb-base block">The Heritage of Fes</span>
            <h2 className="font-display-lg text-display-lg text-surface mb-md">Centuries of Artisan Craftsmanship</h2>
            <p className="font-body-lg text-body-lg text-surface-container-low mb-lg leading-relaxed">
              In the heart of the Fes Medina, our master artisans continue a tradition passed down through seven generations. Every stitch in our caftans is a testament to the "Maalem" (master craftsman) technique, where silk threads meet gold wire in a rhythmic dance of heritage and haute couture.
            </p>
            <div className="grid grid-cols-2 gap-md mb-lg">
              <div className="p-md bg-primary-container/30 border border-secondary/20">
                <h4 className="font-headline-md text-headline-md text-secondary-fixed-dim mb-xs">100%</h4>
                <p className="font-label-sm text-label-sm text-surface-variant">Hand-Embroidered</p>
              </div>
              <div className="p-md bg-primary-container/30 border border-secondary/20">
                <h4 className="font-headline-md text-headline-md text-secondary-fixed-dim mb-xs">Fassi</h4>
                <p className="font-label-sm text-label-sm text-surface-variant">Original Patterns</p>
              </div>
            </div>
            <Link to="/heritage" className="group inline-flex items-center gap-md font-label-md text-label-md text-surface hover:text-secondary-fixed-dim transition-colors">
              {t('heritage.exploreCollection')}
            </Link>
          </div>
          <div className="relative">
            <div className="relative z-10 aspect-square overflow-hidden shadow-2xl">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhoZjgxAVHb4ts9mojfsRrjwpx3qNU8BbefkjHS-NbTif2pjd5_mKOxcFn6-X9xi9IKolv5zxlKIbdRnk3ZOsl1vYq_uaEsX_v8fkF3neDpxEjvFFgdvp9L9aeEwSTgLtYAzXhAss865Qk8nj--6NgF6M5qW4g5myabcObpv0Gsjr9cHCmPSoGhFkVIDJqkxWQM1HEbxZOpCMTybTkoRP0_4yt6cs8j9uznot8FjneXfM3le5DCUBd_hc1d_wUd62nYrBu3nn_E4k" alt="Artisan" />
            </div>
            <div className="absolute -bottom-12 -left-12 w-1/2 aspect-video overflow-hidden border-8 border-primary z-20 shadow-xl hidden md:block">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDE2AcCbH2-k32wd0MhJ9sTjiDPBGbKkez2jm3PMPsV-05BAXQIFjSvwJdv-lJA-Vp4VcvsvKA8L0bmZkv0gxCxW_ZEEHUrMKj4ZdXtLYFtAhOMFIQind-HnhrpR8TbVPZtCJyanpq-eH8kawtVkmgKHcZo32_hb255v4CviuTMMxHS0ghIbZohTS2DYxAe-SMW_O0WGtsYEcNI_uYrneOJVOLYOqW6_oqDT9tTIqDytEjLvA9EVdTAsWwjrWaVuua_2pB0Fv8byJ8" alt="Zellige" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-xl bg-surface-container-low">
        <div className="max-w-3xl mx-auto px-gutter text-center">
          <h3 className="font-headline-lg text-headline-lg text-primary mb-md">{t('home.joinHeritage')}</h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-lg">{t('home.joinDesc')}</p>
          <form className="flex flex-col sm:flex-row gap-xs">
            <input className="flex-1 px-md py-md bg-surface border border-outline focus:border-secondary focus:ring-0 transition-all font-body-md" placeholder={t('home.emailPlaceholder')} type="email" />
            <button className="px-xl py-md bg-primary text-surface font-label-md uppercase tracking-widest hover:bg-secondary transition-all" type="submit">
              {t('home.subscribe')}
            </button>
          </form>
        </div>
      </section>

      <section className="py-xl bg-surface-container-low relative">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="text-center mb-xl">
            <h2 className="font-headline-lg text-headline-lg text-primary mb-2">{t('home.newArrivals')}</h2>
            <p className="font-body-md text-on-surface-variant italic">{t('home.newArrivalsDesc')}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
            {featuredProducts.map((product) => (
              <ProductCardHome key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
