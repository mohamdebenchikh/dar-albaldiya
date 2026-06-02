import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useForm } from 'react-hook-form'
import { useAuthStore } from '../store/authStore'
import Input from '../components/ui/Input'

interface LoginForm {
  email: string
  password: string
}

interface RegisterForm {
  name: string
  email: string
  phone: string
  password: string
  confirmPassword: string
  terms: boolean
}

export default function Auth() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { login, register: registerUser } = useAuthStore()
  const [isLogin, setIsLogin] = useState(true)
  const [error, setError] = useState('')

  const loginForm = useForm<LoginForm>()
  const registerForm = useForm<RegisterForm>()

  const handleLogin = async (data: LoginForm) => {
    setError('')
    const success = await login(data.email, data.password)
    if (success) navigate('/account')
  }

  const handleRegister = async (data: RegisterForm) => {
    setError('')
    const success = await registerUser(data.name, data.email, data.password)
    if (success) navigate('/account')
  }

  return (
    <div className="max-w-container-max mx-auto px-gutter py-xl relative">
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none zellige-pattern flex justify-center">
        <div className="w-full max-w-4xl h-full mahrab-arch bg-primary opacity-5 mt-20" />
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-lg bg-surface-container-lowest/80 backdrop-blur-sm rounded-xl overflow-hidden border border-outline-variant shadow-lg max-w-5xl mx-auto">
        <section className={`p-lg md:p-xl flex flex-col ${isLogin ? '' : 'hidden lg:flex'} ${!isLogin ? 'border-b lg:border-b-0 lg:border-r border-outline-variant' : 'border-b lg:border-b-0 lg:border-r border-outline-variant'}`}>
          <div className="mb-md">
            <h1 className="font-headline-lg text-headline-lg text-primary mb-xs">تسجيل الدخول</h1>
            <h2 className="font-headline-md text-headline-md text-secondary-fixed-dim/80 mb-md">{t('auth.loginSubtitle')}</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-lg">{t('auth.loginDesc')}</p>
          </div>

          <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-md">
            <Input label={t('auth.email')} type="email" placeholder="email@example.com" registration={loginForm.register('email', { required: 'Required' })} error={loginForm.formState.errors.email?.message} />
            <div className="flex flex-col gap-xs">
              <div className="flex justify-between items-center">
                <label className="font-label-md text-label-md uppercase text-on-surface-variant">{t('auth.password')}</label>
                <a className="font-label-sm text-label-sm text-secondary hover:underline" href="#">{t('auth.forgotPassword')}</a>
              </div>
              <input className="bg-surface-container-low border border-outline-variant px-md py-sm rounded-lg focus:ring-1 focus:ring-secondary focus:border-secondary outline-none form-inset transition-all" type="password" placeholder="••••••••" {...loginForm.register('password', { required: 'Required' })} />
              {loginForm.formState.errors.password && <span className="font-label-sm text-error">{loginForm.formState.errors.password.message}</span>}
            </div>
            {error && <p className="font-label-sm text-error">{error}</p>}
            <button type="submit" className="w-full bg-primary text-on-primary font-label-md py-md rounded-lg hover:bg-primary-container transition-all shadow-sm active:scale-[0.98] mt-md">
              {t('auth.signIn')}
            </button>
          </form>

          <div className="mt-xl">
            <p className="text-center font-label-sm text-on-surface-variant mb-4">
              {isLogin ? t('auth.noAccount') : t('auth.hasAccount')}
              <button className="text-primary font-bold ml-1 hover:underline" onClick={() => setIsLogin(!isLogin)}>
                {isLogin ? t('auth.createOne') : t('auth.signInLink')}
              </button>
            </p>
          </div>
        </section>

        <section className={`p-lg md:p-xl flex flex-col bg-surface-container-low/30 ${!isLogin ? '' : 'hidden lg:flex'}`}>
          <div className={`mb-md ${isLogin ? 'text-right md:text-left' : 'text-right md:text-left'}`}>
            <h1 className="font-headline-lg text-headline-lg text-secondary mb-xs">إنشاء حساب</h1>
            <h2 className="font-headline-md text-headline-md text-primary/80 mb-md">{t('auth.registerSubtitle')}</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mb-lg">{t('auth.registerDesc')}</p>
          </div>

          <form onSubmit={registerForm.handleSubmit(handleRegister)} className="space-y-sm">
            <Input label={t('auth.fullName')} placeholder="John Doe" registration={registerForm.register('name', { required: 'Required' })} error={registerForm.formState.errors.name?.message} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <Input label={t('auth.email')} type="email" placeholder="email@example.com" registration={registerForm.register('email', { required: 'Required' })} error={registerForm.formState.errors.email?.message} />
              <Input label={t('auth.phone')} type="tel" placeholder="+212 600-000000" registration={registerForm.register('phone')} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <Input label={t('auth.password')} type="password" placeholder="••••••••" registration={registerForm.register('password', { required: 'Required', minLength: { value: 6, message: 'Min 6 characters' } })} error={registerForm.formState.errors.password?.message} />
              <Input label={t('auth.confirmPassword')} type="password" placeholder="••••••••" registration={registerForm.register('confirmPassword', { required: 'Required', validate: (v) => v === registerForm.watch('password') || 'Passwords do not match' })} error={registerForm.formState.errors.confirmPassword?.message} />
            </div>
            <div className="flex items-center gap-sm py-sm">
              <input type="checkbox" id="terms" className="rounded border-outline-variant text-primary focus:ring-primary" {...registerForm.register('terms', { required: 'You must agree' })} />
              <label htmlFor="terms" className="font-label-sm text-label-sm text-on-surface-variant">
                {t('auth.agreeTerms')}
              </label>
            </div>
            {registerForm.formState.errors.terms && <p className="font-label-sm text-error">{registerForm.formState.errors.terms.message}</p>}
            <button type="submit" className="w-full bg-secondary text-on-secondary font-label-md py-md rounded-lg hover:bg-on-secondary-fixed-variant transition-all shadow-sm active:scale-[0.98] mt-base">
              {t('auth.createAccount')}
            </button>
          </form>

          <div className="mt-xl">
            <p className="text-center font-label-sm text-on-surface-variant">
              {t('auth.hasAccount')}
              <button className="text-primary font-bold ml-1 hover:underline" onClick={() => setIsLogin(true)}>{t('auth.signInLink')}</button>
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
