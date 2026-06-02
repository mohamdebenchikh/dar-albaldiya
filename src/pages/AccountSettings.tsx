import { Navigate } from 'react-router'
import { useForm } from 'react-hook-form'
import { useAuthStore } from '../store/authStore'
import { Link } from 'react-router'
import Input from '../components/ui/Input'
import { useTranslation } from 'react-i18next'
import { LayoutGrid, Receipt, Heart, Settings } from 'lucide-react'

interface SettingsForm {
  name: string
  email: string
  phone: string
  currentPassword: string
  newPassword: string
}

export default function AccountSettings() {
  const { isAuthenticated, user } = useAuthStore()
  const { t } = useTranslation()
  const { register, handleSubmit } = useForm<SettingsForm>({
    defaultValues: { name: user?.name, email: user?.email },
  })

  if (!isAuthenticated) return <Navigate to="/auth" replace />

  const onSubmit = (_data: SettingsForm) => {
    alert('Settings updated successfully!')
  }

  return (
    <div className="max-w-container-max mx-auto px-gutter py-lg">
      <h1 className="font-headline-lg text-headline-lg text-primary mb-lg">{t('account.title')}</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
        <aside className="space-y-1">
          {[
            { label: t('account.dashboard'), href: '/account', icon: 'grid_view' },
            { label: t('account.orders'), href: '/account/orders', icon: 'receipt_long' },
            { label: t('account.wishlist'), href: '/account/wishlist', icon: 'favorite' },
            { label: t('account.settings'), href: '/account/settings', icon: 'settings', active: true },
          ].map((item) => (
            <Link key={item.href} to={item.href} className={`flex items-center gap-3 px-4 py-3 rounded-lg font-label-md transition-colors ${item.active ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:bg-surface-container hover:text-primary'}`}>
              {item.icon === 'grid_view' ? <LayoutGrid size={24} /> : item.icon === 'receipt_long' ? <Receipt size={24} /> : item.icon === 'favorite' ? <Heart size={24} /> : item.icon === 'settings' ? <Settings size={24} /> : null}
              {item.label}
            </Link>
          ))}
        </aside>

        <div className="md:col-span-3 space-y-lg">
          <form onSubmit={handleSubmit(onSubmit)} className="bg-surface-container-low p-lg rounded-xl border border-outline-variant space-y-md">
            <h2 className="font-headline-md text-headline-md text-primary mb-md">{t('account.personalInfo')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <Input label={t('auth.fullName')} registration={register('name')} />
              <Input label={t('auth.email')} type="email" registration={register('email')} />
              <Input label={t('auth.phone')} type="tel" registration={register('phone')} />
            </div>
            <h2 className="font-headline-md text-headline-md text-primary mb-md pt-md border-t border-outline-variant">{t('account.changePassword')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <Input label={t('account.currentPassword')} type="password" registration={register('currentPassword')} />
              <Input label={t('account.newPassword')} type="password" registration={register('newPassword')} />
            </div>
            <button type="submit" className="bg-primary text-on-primary px-8 py-3 rounded-lg font-label-md uppercase hover:bg-primary-container transition-all">
              {t('account.saveChanges')}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
