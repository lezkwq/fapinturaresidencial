import { useEffect, useRef, useState, type ReactNode } from 'react'
import { BuildingsIcon as Buildings } from '@phosphor-icons/react/dist/csr/Buildings'
import { CalendarDotsIcon as CalendarDots } from '@phosphor-icons/react/dist/csr/CalendarDots'
import { ChatCircleDotsIcon as ChatCircleDots } from '@phosphor-icons/react/dist/csr/ChatCircleDots'
import { FileTextIcon as FileText } from '@phosphor-icons/react/dist/csr/FileText'
import { HouseIcon as House } from '@phosphor-icons/react/dist/csr/House'
import { KeyIcon as Key } from '@phosphor-icons/react/dist/csr/Key'
import { ListIcon as List } from '@phosphor-icons/react/dist/csr/List'
import { PaintBrushBroadIcon as PaintBrushBroad } from '@phosphor-icons/react/dist/csr/PaintBrushBroad'
import { PaintRollerIcon as PaintRoller } from '@phosphor-icons/react/dist/csr/PaintRoller'
import { StarIcon as Star } from '@phosphor-icons/react/dist/csr/Star'
import { StorefrontIcon as Storefront } from '@phosphor-icons/react/dist/csr/Storefront'
import { WhatsappLogoIcon as WhatsappLogo } from '@phosphor-icons/react/dist/csr/WhatsappLogo'
import { XIcon as X } from '@phosphor-icons/react/dist/csr/X'
import { asset, business, whatsapp } from './business'
import LowerSections, { Footer } from './LowerSections'

const nav = [
  ['inicio', 'Início'], ['servicos', 'Serviços'], ['como-funciona', 'Como funciona'],
  ['diferenciais', 'Por que escolher'], ['avaliacoes', 'Avaliações'], ['cores', 'Cores'],
]

const options = [
  { category: 'Residencial', title: 'Renove sua casa', description: 'Pintura de casas, apartamentos e ambientes internos ou externos.', action: 'Orçamento personalizado', icon: House, color: 'yellow', message: business.messages.residential },
  { category: 'Imóveis', title: 'Entrega de imóvel', description: 'Pintura para devolução de apartamentos, locações e preparação de imóveis.', action: 'Converse com a gente', icon: Key, color: 'cyan', message: business.messages.handover },
  { category: 'Empresarial', title: 'Comercial e predial', description: 'Pintura e manutenção de estabelecimentos, fachadas e áreas comuns.', action: 'Solicite uma avaliação', icon: Buildings, color: 'blue', message: business.messages.commercial },
] as const

const steps = [
  { title: 'Vamos conversar', copy: 'Conte pelo WhatsApp o que você precisa pintar e onde fica o imóvel.', icon: ChatCircleDots, color: 'orange' },
  { title: 'Seu orçamento', copy: 'Avaliamos as necessidades do serviço e combinamos os detalhes do orçamento.', icon: FileText, color: 'navy' },
  { title: 'Combinamos a data', copy: 'Definimos com você o melhor momento para realizar a pintura.', icon: CalendarDots, color: 'yellow' },
  { title: 'Hora de pintar', copy: 'Realizamos o serviço com atenção ao acabamento e cuidado com seu imóvel.', icon: PaintRoller, color: 'blue' },
] as const

const services = [
  { title: 'Pintura residencial', copy: 'Renove sua casa ou apartamento com pintura de paredes, ambientes internos, áreas externas e acabamentos.', icon: PaintBrushBroad, color: 'orange', message: business.messages.residential },
  { title: 'Pintura comercial', copy: 'Valorize a aparência da sua empresa com pintura para lojas, escritórios e outros espaços comerciais.', icon: Storefront, color: 'navy', message: business.messages.commercial },
  { title: 'Pintura e manutenção predial', copy: 'Pintura de fachadas, áreas comuns e serviços de manutenção para imóveis e edifícios.', icon: Buildings, color: 'cyan', message: business.messages.maintenance },
  { title: 'Imobiliárias e pequenos reparos', copy: 'Pintura para entrega de imóveis, preparação para novas locações e pequenos reparos em ambientes residenciais e comerciais.', icon: Key, color: 'yellow', message: business.messages.realtor },
] as const

function ContactLink({ children, className, message }: { children: ReactNode; className: string; message?: string }) {
  return <a className={className} href={whatsapp(message)} target="_blank" rel="noopener noreferrer">{children}</a>
}

function Header({ scrolled }: { scrolled: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const desktop = window.matchMedia('(min-width: 861px)')
    const closeOnDesktop = () => { if (desktop.matches) dialog.current?.close() }
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      document.body.style.overflow = previousOverflow
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [menuOpen])

  return (
    <header id="site-header" className="site-header" data-scrolled={scrolled}>
      <div className="shell header-inner">
        <a href="#inicio" className="site-brand" aria-label="FA Pinturas, início">
          <img src={asset('assets/brand/logo-header.png')} alt="" width="122" height="72" />
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <ContactLink className="btn header-contact">Meu orçamento</ContactLink>
        <button id="menu-toggle" type="button" className="menu-toggle" aria-label="Abrir menu" aria-controls="menu-mobile" aria-expanded={menuOpen} onClick={() => {
          dialog.current?.showModal()
          setMenuOpen(true)
        }}>
          <List size={26} aria-hidden="true" />
        </button>
      </div>
      <dialog id="menu-mobile" ref={dialog} className="menu-mobile" aria-label="Menu principal" onClose={() => setMenuOpen(false)} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }}>
        <div className="menu-panel">
          <button type="button" className="menu-toggle menu-close" autoFocus aria-label="Fechar menu" onClick={() => dialog.current?.close()}><X size={24} aria-hidden="true" /></button>
          <nav aria-label="Navegação em dispositivos móveis">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => dialog.current?.close()}>{label}</a>)}
          </nav>
          <ContactLink className="btn btn-dark"><WhatsappLogo size={21} aria-hidden="true" /> Meu orçamento</ContactLink>
        </div>
      </dialog>
    </header>
  )
}

function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero-paint" aria-hidden="true"><span /></div>
      <picture>
        <source media="(max-width: 680px)" srcSet={asset('assets/painting/hero-paint-roller-mobile.webp')} type="image/webp" width="700" height="497" />
        <source srcSet={asset('assets/painting/hero-paint-roller.webp')} media="(width > 680px)" type="image/webp" width="1320" height="937" />
        <source media="(max-width: 680px)" srcSet={asset('assets/painting/hero-paint-roller-mobile.png')} width="700" height="497" />
        <img className="hero-roller" src={asset('assets/painting/hero-paint-roller.png')} alt="" width="1320" height="937" fetchPriority="high" />
      </picture>
      <div className="shell hero-shell">
        <div className="hero-copy">
          <p className="hero-location">Pintura em Itajaí e região</p>
          <h1 id="hero-title">O que você<br />precisa pintar?</h1>
          <p className="hero-description">Pintura residencial, comercial e predial com cuidado, capricho e atenção aos detalhes.</p>
          <div className="hero-choices">
            <ContactLink className="btn hero-residential" message={business.messages.residential}>
              <span className="button-icon"><House size={20} aria-hidden="true" /></span>
              Residencial
            </ContactLink>
            <ContactLink className="btn btn-dark hero-commercial" message={business.messages.commercial}>
              <span className="button-icon"><PaintRoller size={20} aria-hidden="true" /></span>
              Comercial e predial
            </ContactLink>
          </div>
          <a className="hero-rating" aria-label={business.rating} href={business.maps} target="_blank" rel="noopener noreferrer">
            <span className="hero-stars" aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <Star key={index} weight="fill" size={15} />)}</span>
            4,9 no Google <span aria-hidden="true">·</span> 65+ avaliações
          </a>
        </div>
      </div>
    </section>
  )
}

function PaintingOptions() {
  return (
    <section className="options" aria-labelledby="options-title">
      <h2 id="options-title" className="sr-only">Opções de pintura</h2>
      <div className="transition transition-options" aria-hidden="true" />
      <div className="shell options-layout">
        <div className="option-card-set">
          {options.map(({ category, title, description, action, icon: Icon, color, message }) => (
            <a key={title} className={`option-card accent-${color}`} href={whatsapp(message)} target="_blank" rel="noopener noreferrer">
              <span className="option-icon"><Icon size={26} aria-hidden="true" /></span>
              <span className="option-category">{category}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="option-action">{action}</span>
            </a>
          ))}
        </div>
        <div className="options-copy">
          <p className="options-heading">Cada pintura tem<br /><strong>suas necessidades.</strong></p>
          <p className="options-description">Seja para renovar um ambiente, preparar um imóvel para entrega ou melhorar a aparência da sua empresa, conte com a FA Pinturas para avaliar o serviço e orientar você na escolha da melhor solução.</p>
          <ContactLink className="btn btn-light">Solicitar orçamento</ContactLink>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="como-funciona" className="process" aria-labelledby="process-title">
      <div className="transition transition-process" aria-hidden="true" />
      <div className="shell process-content">
        <h2 id="process-title">Da primeira conversa<br /><strong>à entrega da pintura.</strong></h2>
        <ol className="step-grid">
          {steps.map(({ title, copy, icon: Icon, color }, index) => (
            <li key={title} className={`step-card accent-${color}`}>
              <div className="step-top">
                <h3>{index + 1}. {title}</h3>
                <Icon size={42} weight="light" aria-hidden="true" />
              </div>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
        <p className="process-note">Converse diretamente com quem entende de pintura e tire suas dúvidas antes de contratar.</p>
        <ContactLink className="btn btn-dark"><WhatsappLogo className="cta-icon" size={20} aria-hidden="true" /> Conversar pelo WhatsApp</ContactLink>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="servicos" className="services" aria-labelledby="services-title">
      <div className="shell">
        <h2 id="services-title">Nossos <strong>serviços</strong></h2>
        <div className="service-grid">
          {services.map(({ title, copy, icon: Icon, color, message }) => (
            <a className={`service-card accent-${color}`} key={title} href={whatsapp(message)} target="_blank" rel="noopener noreferrer">
              <Icon className="service-icon" size={44} weight="duotone" aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [heroExited, setHeroExited] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('inicio')
    if (!hero) return
    const updateHeader = () => setScrolled(window.scrollY > 18)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    const observer = new IntersectionObserver(([entry]) => {
      setHeroExited(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0)
    })
    observer.observe(hero)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateHeader)
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <Header scrolled={scrolled} />
      <main id="conteudo">
        <Hero />
        <PaintingOptions />
        <Process />
        <Services />
        <LowerSections />
      </main>
      <Footer />
      <div id="whatsapp-fixo" className="floating-cta" data-active={heroExited} inert={!heroExited}>
        <ContactLink className="btn btn-dark"><WhatsappLogo size={23} aria-hidden="true" /> Solicitar orçamento</ContactLink>
      </div>
    </>
  )
}
