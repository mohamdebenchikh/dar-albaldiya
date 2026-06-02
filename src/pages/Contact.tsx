import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import Input from '../components/ui/Input'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'

interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
}

export default function Contact() {
  const { t } = useTranslation()
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactForm>()

  const onSubmit = (data: ContactForm) => {
    console.log(data)
    alert(t('contact.success'))
    reset()
  }

  return (
    <div className="max-w-container-max mx-auto px-gutter py-lg">
      <div className="text-center mb-xl">
        <h1 className="font-display-lg text-display-lg text-primary mb-2">{t('contact.title')}</h1>
        <p className="text-body-lg text-on-surface-variant max-w-xl mx-auto">{t('contact.desc')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl max-w-5xl mx-auto">
        <div className="bg-surface-container-low p-lg rounded-xl border border-outline-variant">
          <h2 className="font-headline-md text-headline-md text-primary mb-md">{t('contact.sendMessage')}</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-md">
            <Input label={t('contact.name')} placeholder="Your full name" registration={register('name', { required: 'Required' })} error={errors.name?.message} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <Input label={t('contact.email')} type="email" placeholder="email@example.com" registration={register('email', { required: 'Required' })} error={errors.email?.message} />
              <Input label={t('contact.subject')} placeholder="How can we help?" registration={register('subject', { required: 'Required' })} error={errors.subject?.message} />
            </div>
            <div className="flex flex-col gap-xs">
              <label className="font-label-md text-label-md uppercase text-on-surface-variant">{t('contact.message')}</label>
              <textarea
                className="bg-surface border border-outline-variant px-md py-sm rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none form-inset transition-all min-h-[150px]"
                placeholder="Tell us about your inquiry..."
                {...register('message', { required: 'Required' })}
              />
              {errors.message && <span className="font-label-sm text-error">{errors.message.message}</span>}
            </div>
            <button type="submit" className="w-full bg-primary text-on-primary py-3 rounded-lg font-label-md uppercase tracking-widest hover:bg-primary-container transition-all">
              {t('contact.send')}
            </button>
          </form>
        </div>

        <div className="space-y-md">
          <div className="bg-surface-container-low p-lg rounded-xl border border-outline-variant space-y-md">
            <h2 className="font-headline-md text-headline-md text-primary mb-md">{t('contact.visitBoutique')}</h2>
            {[
              { icon: 'location_on', title: t('contact.address'), detail: '42 Rue de la Médina, Marrakesh, Morocco' },
              { icon: 'phone', title: t('contact.phone'), detail: '+212 522 00 11 22' },
              { icon: 'mail', title: t('contact.email'), detail: 'heritage@daralbaldiya.com' },
              { icon: 'schedule', title: t('contact.hours'), detail: 'Mon-Sat: 9:00 AM - 8:00 PM' },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                {item.icon === "location_on" ? <MapPin size={24} className="text-secondary" /> : item.icon === "phone" ? <Phone size={24} className="text-secondary" /> : item.icon === "mail" ? <Mail size={24} className="text-secondary" /> : item.icon === "schedule" ? <Clock size={24} className="text-secondary" /> : null}
                <div>
                  <h4 className="font-label-md text-primary">{item.title}</h4>
                  <p className="text-body-md text-on-surface-variant">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-primary text-white p-lg rounded-xl">
            <h3 className="font-headline-md mb-2">{t('contact.bespoke')}</h3>
            <p className="text-body-md opacity-90 mb-4">{t('contact.bespokeDesc')}</p>
            <a className="inline-block border-b-2 border-secondary-container font-label-md uppercase tracking-widest pb-1" href="#">
              {t('contact.inquireNow')}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
