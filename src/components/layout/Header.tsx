import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useCartStore } from '../../store/cartStore'
import MiniCart from './MiniCart'
import { Menu, Search, User, Heart, ShoppingBag, X, ChevronDown, Globe } from 'lucide-react'

export default function Header() {
  const { t, i18n } = useTranslation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [accordionOpen, setAccordionOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const { getItemCount, openCart } = useCartStore()

  const languages = [
    { code: 'en', label: 'EN' },
    { code: 'ar', label: 'AR' },
    { code: 'fr', label: 'FR' },
  ]

  const navLinks = [
    { label: t('nav.newArrivals'), href: '/shop?sort=newest' },
    { label: t('nav.baldiya'), href: '/shop?category=Baldiya' },
    { label: t('nav.caftanTakchita'), href: '/shop?category=Caftan' },
    { label: t('nav.djellaba'), href: '/shop?category=Djellaba' },
    { label: t('nav.accessories'), href: '/shop?category=Accessories' },
    { label: t('nav.sale'), href: '/shop?sale=true', isSale: true },
  ]

  const megaMenuColumns = [
    {
      title: t('mega.wedding'),
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3g5xRmmGFfZ7vt5aB3gpU0hRniSLvD4hYfbt3ka8dbGSlUBMdhl8-hxF5wqwXpSQZB9UnrvSaSIbZSo-vpUHkSVfZcQM7HVF8yB2OokK_gYLpV_P2pzE7hnSL9LZhY27zWSHYo7Wg31GZeWfi2Z5oH7yWZ24Xj73wgDvtpdP-fvkWogu8KeXLt31OdaUsSrSa4K5WuSHvcyJV_lAggi6-H9prfCj46rmeyVQjERNNQD39DdL2BDSg_1gRdfB33FyK6Uy3gsI54po',
      links: [t('mega.bridalTakchitas'), t('mega.goldThreadKaftans'), t('mega.weddingGuestWear'), t('mega.artisanVeils')],
    },
    {
      title: t('mega.eid'),
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9JYVYEwsYgVMlkgjI1kuiUnKPaWq4cRaj-yz6tSPKpYwfAh1dSpnojrykc5y9_PFLCKpIB9PXM3gOUeThsRDTVXK0Fx_ACdRtgMev8uspsLEtF824VGhUHNT5jjeG7XJhrhiBoYbBAtz3oJLoS8THhFpvWWy4KZ9oKbmiYiMzF5zVYsoddPc-sd_8vgmuqU3UTTsuNkvIWmyVS62_vUHKzMlGn-_sFs2fgFhR47bOmv01aAqEnRf-OLaSlTzwLBhqQnjLxTrmXUM',
      links: [t('mega.festiveDjellabas'), t('mega.traditionalSlippers'), t('mega.childrenHeritage'), t('mega.silkAccessories')],
    },
    {
      title: t('mega.everyday'),
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuARVBAYupM3yll5A-i22_0S8rcmFH_tc-wt35cINkb7_kEPDAJJL1eWRx0tNoxeUBOCwNdjDgvCJ-yJe7oMxJTWTF_nC-cvOYscax6EyZFhNytWENMeF60nNdLIu2TPvV6wGK58_FNUytdvBwOR_hOwIvx71HSx67Zrmt3MDN-DJOG9nJQo6aRzEQoxtCAdTT7Y-3F5Wn-dD-XqQcEgK-jxhj_2_8-kIpnGEljrWGcFm93VxS-es72mmuo-H9dYnENPEC3tDqggT2Q',
      links: [t('mega.modernTunics'), t('mega.linenKaftans'), t('mega.softBaldiyaSets'), t('mega.loungeWear')],
    },
    {
      title: t('mega.formal'),
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0wUSuaRWImhCJtQvjRrqaVv-jQ6wp4C1OzIsAspEHKZtf4zj3b6RJncn-8MX10XP5Z7-DjmHX4C-3-_6mfzWwF3q5aevrNwXIjkt0lzYC5MDM9zA32HhBVFneRbvD2Ebqq1yFgbZ0imkpLzsU0dWctdTt0vIBioMJDrGltvmsfShOl1lEKy6uwXAEklg3retN7ik3qfnuGst2NXdBuRIeJpGex0TS-EE9j7pcJ5cfVqLXKdi-o92azLPlrZw4nYA7uiyFVSfr88E',
      links: [t('mega.galaCaftans'), t('mega.velvetMasterpieces'), t('mega.eveningCapes'), t('mega.statementBelts')],
    },
  ]

  useEffect(() => {
    if (typeof window === 'undefined') return

    const onScroll = () => {
      // consider "not at top" as any scroll > 0 so mega menu stays hidden
      setScrolled(window.pageYOffset > 0)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`)
      setSearchQuery('')
    }
  }

  return (
    <>
      <header className={`header-sticky fixed top-0 left-0 w-full z-50 transition-transform duration-500 ${scrolled ? 'scrolled' : ''}`} id="global-header">
        <div className="main-header bg-surface border-b border-outline-variant transition-all duration-300">
          <div className="max-w-container-max mx-auto px-gutter flex items-center justify-between h-20 md:h-24 gap-lg">
            <button className="md:hidden text-primary" onClick={() => setMobileOpen(true)}>
              <Menu size={32} />
            </button>

            <div className="flex-shrink-0">
              <Link className="font-display-lg text-primary text-[28px] md:text-display-lg tracking-tight" to="/">
                Dar Al-Baldiya
              </Link>
            </div>

            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl relative group">
              <input
                className="w-full bg-surface-container-low border-none focus:ring-1 focus:ring-secondary rounded-full px-6 py-3 text-body-md italic shadow-inner"
                placeholder={t('nav.search')}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-primary">
                <Search size={24} />
              </button>
            </form>

            <div className="flex items-center gap-3 text-primary">
              <div className="hidden md:flex items-center gap-2 font-label-sm text-label-sm mr-2 relative">
                <button
                  className="hover:text-secondary transition-colors flex items-center gap-1"
                  onClick={() => setLangOpen(!langOpen)}
                  onBlur={() => setTimeout(() => setLangOpen(false), 150)}
                >
                  <Globe size={18} />
                  <ChevronDown size={14} className={`transition-transform ${langOpen ? 'rotate-180' : ''}`} />
                </button>
                {langOpen && (
                  <div className="absolute top-full right-0 mt-1 bg-surface shadow-xl border border-outline-variant rounded-lg py-1 min-w-[80px] z-50">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        className={`block w-full text-left px-4 py-2 font-label-sm hover:bg-surface-container transition-colors ${i18n.language === lang.code ? 'text-secondary font-bold' : 'text-on-surface-variant'}`}
                        onClick={() => { i18n.changeLanguage(lang.code); setLangOpen(false) }}
                      >
                        {lang.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <Link to="/auth" className="hidden md:block hover:text-secondary transition-colors group">
                <User size={24} />
              </Link>
              <Link to="/wishlist" className="relative hover:text-secondary transition-colors group">
                <Heart size={24} />
              </Link>
              <button onClick={openCart} className="relative hover:text-secondary transition-colors group">
                <ShoppingBag size={24} />
                {getItemCount() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-secondary text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                    {getItemCount()}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        <nav className="hidden md:block bg-surface-bright/90 backdrop-blur-md border-b border-outline-variant">
          <div className="max-w-container-max mx-auto px-gutter">
            <ul className="flex justify-center items-center gap-8 h-12">
              {navLinks.map((link) => (
                <li key={link.label} className="h-full flex items-center">
                  {link.label === 'Collections' ? (
                    <div className="mega-menu-trigger h-full flex items-center group/nav relative">
                      <Link
                        to={link.href}
                        className="font-label-md text-label-md uppercase tracking-widest text-primary font-bold border-b-2 border-secondary h-full flex items-center"
                      >
                        {link.label}
                      </Link>
                      <div className="mega-menu-content absolute top-full left-1/2 -translate-x-1/2 w-[1100px] bg-white shadow-2xl border-t border-outline-variant p-lg grid grid-cols-5 gap-lg z-50 rounded-b-xl overflow-hidden">
                        <div className="absolute inset-0 zellige-pattern opacity-10 pointer-events-none" />
                        {megaMenuColumns.map((col) => (
                          <div key={col.title} className="relative z-10">
                            <img className="w-full h-32 object-cover rounded-lg mb-4 shadow-sm" src={col.image} alt={col.title} />
                            <h4 className="font-headline-md text-primary mb-3">{col.title}</h4>
                            <ul className="space-y-2 text-body-md text-on-surface-variant">
                              {col.links.map((link) => (
                                <li key={link}>
                                  <a className="hover:text-secondary transition-colors" href="#">{link}</a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <div className="col-span-1 bg-primary text-white p-6 rounded-xl flex flex-col justify-end relative overflow-hidden group">
                          <img
                            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcrdNIjR70hvHRVqtoEyhru4Xq3o7rqncRU9shbEFG8AImLacbqX4yUaDT-fZNJYn6kwUx0RNHDmQkN18WmLDLAtwef_C5Le_6v6haf-q4ky-N-nQI3NLOjVm-0cdeuN3_5sJ3cdEe6EaDdcK12ZlkGBpbVc8KsrzPFftEjfqOcFq63s2J-__XIJUPEsWsuyZRlj17akbU2V3IRnMYXX2hEei2z1G8-m2Ytl58ESJyydXaqdnZf-7dlYW4LyZuFV3MYHD0bBIGHA8"
                            alt="Heritage"
                          />
                          <div className="relative z-10">
                            <h5 className="font-display-lg text-headline-md mb-2 leading-tight">{t('mega.heritageCollection')}</h5>
                            <p className="text-body-md mb-4 opacity-90">{t('mega.heritageDesc')}</p>
                            <a className="inline-block border-b-2 border-secondary-container font-label-md text-label-md uppercase tracking-widest pb-1 hover:text-secondary-container transition-colors" href="#">
                              {t('mega.exploreNow')}
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={link.href}
                      className={`font-label-md text-label-md uppercase tracking-widest transition-colors ${
                        link.isSale ? 'text-error font-bold hover:text-secondary' : 'text-on-surface-variant hover:text-secondary'
                      }`}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </header>

      <div className={`fixed inset-0 z-[100] ${mobileOpen ? '' : 'invisible'}`} id="mobile-menu">
        <div
          className={`absolute inset-0 bg-on-background/40 transition-opacity duration-300 ${
            mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => setMobileOpen(false)}
        />
        <div
          className={`mobile-drawer absolute left-0 top-0 w-[320px] h-full bg-surface shadow-2xl overflow-y-auto ${
            mobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="p-gutter border-b border-outline-variant flex justify-between items-center">
            <span className="font-display-lg text-primary text-[24px]">Dar Al-Baldiya</span>
            <button className="text-on-surface-variant" onClick={() => setMobileOpen(false)}>
              <X size={24} />
            </button>
          </div>
          <div className="py-4">
            <div className="px-gutter mb-6">
              <form onSubmit={handleSearch} className="relative">
                <input
                  className="w-full bg-surface-container border-none rounded-lg px-4 py-2 text-body-md italic"
                  placeholder={t('nav.searchMobile')}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <Search size={24} className="absolute right-3 top-2.5 text-on-surface-variant scale-75" />
              </form>
            </div>
            <nav className="space-y-1">
              {navLinks.map((link) =>
                link.label === 'Collections' ? (
                  <div key={link.label} className="group/accordion">
                    <button
                      className="w-full flex justify-between items-center px-gutter py-4 font-label-md uppercase tracking-widest text-primary font-bold hover:bg-surface-container"
                      onClick={() => setAccordionOpen(!accordionOpen)}
                    >
                      {t('nav.collections')}
                      <ChevronDown size={24} className="transition-transform duration-300" style={{ transform: accordionOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                    </button>
                    <div
                      className="overflow-hidden transition-all duration-300 bg-surface-container-low"
                      style={{ maxHeight: accordionOpen ? '500px' : '0' }}
                    >
                      {[t('mega.wedding'), t('mega.eid'), t('mega.everyday'), t('mega.formal')].map((item) => (
                        <a key={item} className="block pl-10 pr-gutter py-3 text-body-md text-on-surface-variant hover:text-secondary" href="#">
                          {item}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`block px-gutter py-4 font-label-md uppercase tracking-widest hover:bg-surface-container transition-colors ${
                      link.isSale ? 'text-error font-bold' : 'text-on-surface-variant'
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </nav>
            <div className="mt-8 border-t border-outline-variant p-gutter space-y-4">
              <div className="flex items-center gap-3 font-label-sm text-label-sm pb-2 border-b border-outline-variant/50">
                <Globe size={18} className="text-on-surface-variant" />
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    className={`hover:text-secondary transition-colors ${i18n.language === lang.code ? 'text-secondary font-bold' : 'text-on-surface-variant'}`}
                    onClick={() => i18n.changeLanguage(lang.code)}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
              <Link to="/auth" className="flex items-center gap-4 text-on-surface-variant">
                <User size={24} />
                <span className="font-label-md">{t('nav.myAccount')}</span>
              </Link>
              <Link to="/wishlist" className="flex items-center gap-4 text-on-surface-variant">
                <Heart size={24} />
                <span className="font-label-md">{t('nav.wishlist')}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <MiniCart />
    </>
  )
}
