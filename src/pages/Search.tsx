import { useTranslation } from 'react-i18next'
import { useSearchParams } from 'react-router'
import { products } from '../data/products'
import ProductCard from '../components/ui/ProductCard'
import { SearchX } from 'lucide-react'

export default function Search() {
  const { t } = useTranslation()
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q')?.toLowerCase() || ''

  const results = products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  )

  return (
    <div className="max-w-container-max mx-auto px-gutter py-lg">
      <div className="mb-lg">
        <h1 className="font-headline-lg text-headline-lg text-primary mb-xs">{t('search.title')}</h1>
        <p className="text-body-md text-on-surface-variant">
          {q ? t('search.resultsFor', { count: results.length, query: q }) : t('search.enterTerm')}
        </p>
      </div>

      {results.length === 0 ? (
        <div className="text-center py-xl">
          <SearchX size={64} className="text-outline mb-4" />
          <h2 className="font-headline-md text-primary mb-2">{t('search.noResults')}</h2>
          <p className="text-body-md text-on-surface-variant">{t('search.noResultsDesc')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
