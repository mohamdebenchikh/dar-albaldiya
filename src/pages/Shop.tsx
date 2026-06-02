import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { products } from '../data/products'
import ProductCard from '../components/ui/ProductCard'
import { ChevronRight, SlidersHorizontal, ChevronDown, ChevronLeft } from 'lucide-react'

const categories = ['Baldiya', 'Caftan', 'Takchita', 'Djellaba', 'Accessories']

export default function Shop() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const categoryParam = searchParams.get('category')
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || '')
  const [priceRange, setPriceRange] = useState(10000)
  const [sortBy, setSortBy] = useState('newest')

  let filtered = [...products]
  if (selectedCategory) {
    filtered = filtered.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase())
  }
  filtered = filtered.filter((p) => p.price <= priceRange)

  switch (sortBy) {
    case 'price-low':
      filtered.sort((a, b) => a.price - b.price)
      break
    case 'price-high':
      filtered.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating)
      break
  }

  return (
    <div className="max-w-container-max mx-auto px-gutter py-lg">
      <section className="mb-lg">
        <nav aria-label="Breadcrumb" className="flex items-center gap-xs font-label-sm text-label-sm text-on-surface-variant mb-base">
          <a className="hover:text-primary transition-colors" href="/">{t('shop.breadcrumbHome')}</a>
          <ChevronRight size={16} />
          <span className="text-secondary font-bold">{t('shop.breadcrumbShop')}</span>
        </nav>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
          <div>
            <h2 className="font-display-lg text-display-lg text-primary mb-xs">{t('shop.title')}</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">{t('shop.showing', { count: filtered.length, total: products.length })}</p>
          </div>
        </div>
      </section>

      <div className="flex flex-col lg:flex-row gap-lg">
        <aside className="w-full lg:w-72 flex-shrink-0 space-y-md">
          <div className="bg-surface-container-low p-md rounded-xl border border-outline-variant">
            <div className="flex items-center justify-between mb-md">
              <h3 className="font-label-md text-label-md uppercase text-primary tracking-widest">{t('shop.filters')}</h3>
              <SlidersHorizontal size={24} className="text-secondary" />
            </div>

            <div className="border-b border-outline-variant pb-base mb-base">
              <h4 className="font-label-md text-label-md text-on-surface py-2">{t('shop.category')}</h4>
              <div className="space-y-sm mt-xs">
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center gap-sm cursor-pointer group">
                    <input
                      type="checkbox"
                      className="rounded border-outline text-primary focus:ring-primary h-4 w-4"
                      checked={selectedCategory === cat}
                      onChange={() => setSelectedCategory(selectedCategory === cat ? '' : cat)}
                    />
                    <span className="font-body-md text-body-md text-on-surface-variant group-hover:text-primary">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="border-b border-outline-variant pb-base mb-base">
              <h4 className="font-label-md text-label-md text-on-surface py-2">{t('shop.priceRange')}</h4>
              <div className="mt-xs px-2">
                <input type="range" min={0} max={10000} step={100} value={priceRange} onChange={(e) => setPriceRange(Number(e.target.value))} className="w-full accent-secondary" />
                <div className="flex justify-between mt-xs font-label-sm text-label-sm text-on-surface-variant">
                  <span>0 {t('common.MAD')}</span>
                  <span>{priceRange.toLocaleString()} {t('common.MAD')}</span>
                </div>
              </div>
            </div>

            <div className="border-b border-outline-variant pb-base mb-base">
              <h4 className="font-label-md text-label-md text-on-surface py-2">{t('shop.colorPalette')}</h4>
              <div className="flex flex-wrap gap-sm mt-xs">
                {['#7B1F1F', '#F5EED8', '#C4871A', '#166534', '#1E3A5F', '#000000'].map((color) => (
                  <button key={color} className="w-8 h-8 rounded-full border-2 border-white shadow-sm hover:scale-110 transition-transform" style={{ backgroundColor: color }} />
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-label-md text-label-md text-on-surface py-2">{t('shop.size')}</h4>
              <div className="grid grid-cols-3 gap-xs mt-xs">
                {['XS', 'S', 'M', 'L', 'XL', '2XL'].map((size) => (
                  <button key={size} className="py-1 px-2 border border-outline rounded-sm font-label-sm text-label-sm hover:bg-primary-fixed transition-colors">{size}</button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <section className="flex-grow">
          <div className="flex items-center justify-between mb-md bg-surface-container-low p-sm rounded-lg border border-outline-variant">
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-transparent font-label-md text-label-md text-on-surface border-none focus:ring-0 pr-lg cursor-pointer"
              >
                <option value="newest">{t('shop.sortNewest')}</option>
                <option value="price-low">{t('shop.sortLowHigh')}</option>
                <option value="price-high">{t('shop.sortHighLow')}</option>
                <option value="rating">{t('shop.sortBestsellers')}</option>
              </select>
              <ChevronDown size={24} className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-secondary" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-md">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-xl flex flex-col items-center gap-lg">
            <div className="flex items-center gap-sm">
              <button className="w-10 h-10 flex items-center justify-center border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary transition-all">
                <ChevronLeft size={24} />
              </button>
              <button className="w-10 h-10 flex items-center justify-center bg-primary text-on-primary font-bold">1</button>
              <button className="w-10 h-10 flex items-center justify-center border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary transition-all">2</button>
              <button className="w-10 h-10 flex items-center justify-center border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary transition-all">3</button>
              <span className="text-on-surface-variant">...</span>
              <button className="w-10 h-10 flex items-center justify-center border border-outline-variant text-on-surface-variant hover:border-primary hover:text-primary transition-all">
                <ChevronRight size={24} />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
