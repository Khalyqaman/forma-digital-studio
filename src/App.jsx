import { useLayoutEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SiteHeader from './components/SiteHeader.jsx'
import {
  ContactSection,
  FaqSection,
  Footer,
  HeroSection,
  PricingSection,
  ProcessSection,
  ProjectsSection,
  ServicesSection,
  WhySection,
} from './components/SiteSections.jsx'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: !prefersReducedMotion,
      wheelMultiplier: 0.9,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const updateScroll = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(updateScroll)
    gsap.ticker.lagSmoothing(0)

    const context = gsap.context(() => {
      if (prefersReducedMotion) return

      const heroPhrases = gsap.utils.toArray('.hero-phrase')

      if (heroPhrases.length > 1) {
        gsap.set(heroPhrases, { yPercent: 105, autoAlpha: 0 })
        gsap.set(heroPhrases[0], { yPercent: 0, autoAlpha: 1 })

        const phraseTimeline = gsap.timeline({
          repeat: -1,
          repeatDelay: 1.8,
        })

        heroPhrases.forEach((phrase, index) => {
          const nextPhrase = heroPhrases[(index + 1) % heroPhrases.length]

          phraseTimeline
            .to(
              phrase,
              {
                yPercent: -105,
                autoAlpha: 0,
                duration: 0.42,
                ease: 'power2.inOut',
              },
              '+=2.35',
            )
            .fromTo(
              nextPhrase,
              { yPercent: 105, autoAlpha: 0 },
              {
                yPercent: 0,
                autoAlpha: 1,
                duration: 0.52,
                ease: 'power3.out',
                immediateRender: false,
              },
              '<+0.08',
            )
        })
      }

      gsap.fromTo(
        '.hero-copy > *, .hero-visual',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.15,
        },
      )

      gsap
        .utils
        .toArray('.reveal:not(.service-card):not(.project-card)')
        .forEach((element) => {
          gsap.fromTo(
            element,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: element,
                start: 'top 88%',
                once: true,
              },
            },
          )
        })

      const cardReveals = gsap.utils.toArray(
        '.service-card.reveal, .project-card.reveal',
      )

      try {
        cardReveals.forEach((card, index) => {
          gsap.fromTo(
            card,
            { opacity: 0, y: 35 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              delay: (index % 3) * 0.12,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reverse',
                invalidateOnRefresh: true,
              },
            },
          )
        })

        ScrollTrigger.refresh()
      } catch (error) {
        gsap.killTweensOf(cardReveals)
        cardReveals.forEach((card) => {
          card.style.removeProperty('opacity')
          card.style.removeProperty('visibility')
          card.style.removeProperty('transform')
        })
        console.error(
          'Unable to initialize service and project card reveals.',
          error,
        )
      }
    })

    return () => {
      context.revert()
      gsap.ticker.remove(updateScroll)
      lenis.destroy()
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <SiteHeader />
      <main id="main" className="overflow-hidden">
        <HeroSection />
        <div className="ticker" aria-label="Работаем по всему Казахстану">
          <div className="ticker-track" aria-hidden="true">
            {[0, 1].map((copy) => (
              <span className="ticker-group" key={copy}>
                Веб-сайты с характером <i /> Дизайн, который работает <i /> По
                всему Казахстану <i /> От идеи до запуска <i />
              </span>
            ))}
          </div>
        </div>
        <ServicesSection />
        <ProjectsSection />
        <WhySection />
        <ProcessSection />
        <PricingSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App
