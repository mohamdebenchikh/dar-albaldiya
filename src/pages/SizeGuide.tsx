import { useTranslation } from 'react-i18next'
import { Ruler, Mail, Phone } from 'lucide-react'

export default function SizeGuide() {
  const { t } = useTranslation()
  const measurements = [
    { size: 'XS', bust: '80-84', waist: '62-66', hip: '88-92', length: '140' },
    { size: 'S', bust: '85-89', waist: '67-71', hip: '93-97', length: '142' },
    { size: 'M', bust: '90-94', waist: '72-76', hip: '98-102', length: '144' },
    { size: 'L', bust: '95-99', waist: '77-81', hip: '103-107', length: '146' },
    { size: 'XL', bust: '100-104', waist: '82-86', hip: '108-112', length: '148' },
    { size: '2XL', bust: '105-109', waist: '87-91', hip: '113-117', length: '150' },
  ]

  return (
    <div className="max-w-container-max mx-auto px-gutter py-lg">
      <div className="text-center mb-xl">
        <h1 className="font-display-lg text-display-lg text-primary mb-2">{t('sizeGuide.title')}</h1>
        <p className="text-body-lg text-on-surface-variant max-w-xl mx-auto">{t('sizeGuide.desc')}</p>
      </div>

      <div className="overflow-x-auto mb-xl">
        <table className="w-full border-collapse bg-surface-container-low rounded-xl overflow-hidden">
          <thead>
            <tr className="bg-primary text-on-primary">
              <th className="p-4 font-label-md uppercase tracking-widest text-left">{t('sizeGuide.size')}</th>
              <th className="p-4 font-label-md uppercase tracking-widest text-left">{t('sizeGuide.bust')}</th>
              <th className="p-4 font-label-md uppercase tracking-widest text-left">{t('sizeGuide.waist')}</th>
              <th className="p-4 font-label-md uppercase tracking-widest text-left">{t('sizeGuide.hip')}</th>
              <th className="p-4 font-label-md uppercase tracking-widest text-left">{t('sizeGuide.length')}</th>
            </tr>
          </thead>
          <tbody>
            {measurements.map((row, i) => (
              <tr key={row.size} className={`border-b border-outline-variant ${i % 2 === 0 ? 'bg-surface' : 'bg-surface-container-low'}`}>
                <td className="p-4 font-bold text-primary">{row.size}</td>
                <td className="p-4 text-on-surface-variant">{row.bust}</td>
                <td className="p-4 text-on-surface-variant">{row.waist}</td>
                <td className="p-4 text-on-surface-variant">{row.hip}</td>
                <td className="p-4 text-on-surface-variant">{row.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
        <div className="bg-surface-container-low p-lg rounded-xl border border-outline-variant">
          <h2 className="font-headline-md text-headline-md text-primary mb-md flex items-center gap-2">
            <Ruler size={24} className="text-secondary" />
            {t('sizeGuide.howToMeasure')}
          </h2>
          <ul className="space-y-3 text-body-md text-on-surface-variant">
            <li><strong className="text-primary">{t('sizeGuide.bust')}:</strong> {t('sizeGuide.bustDesc')}</li>
            <li><strong className="text-primary">{t('sizeGuide.waist')}:</strong> {t('sizeGuide.waistDesc')}</li>
            <li><strong className="text-primary">{t('sizeGuide.hip')}:</strong> {t('sizeGuide.hipDesc')}</li>
            <li><strong className="text-primary">{t('sizeGuide.length')}:</strong> {t('sizeGuide.lengthDesc')}</li>
          </ul>
        </div>

        <div className="bg-primary text-white p-lg rounded-xl">
          <h2 className="font-headline-md text-headline-md mb-md">{t('sizeGuide.needHelp')}</h2>
          <p className="text-body-md opacity-90 mb-4">{t('sizeGuide.helpDesc')}</p>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <Mail size={24} className="text-secondary-container" />
              <span>heritage@daralbaldiya.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={24} className="text-secondary-container" />
              <span>+212 522 00 11 22</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
