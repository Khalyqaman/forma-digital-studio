import { useState } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  LayoutTemplate,
  LifeBuoy,
  MessageCircle,
  MousePointer2,
  Palette,
  ShoppingBag,
  Sparkles,
  Workflow,
} from 'lucide-react'

const CONTACT = {
  whatsapp: '77780516437',
  whatsappDisplay: '+7 778 051 64 37',
  email: 'khalikaman01@gmail.com',
}

const services = [
  {
    number: '01',
    icon: LayoutTemplate,
    title: 'Сайты для бизнеса',
    description:
      'Многостраничный сайт, который понятно рассказывает о компании и помогает клиенту сделать следующий шаг.',
    tags: ['Структура', 'Дизайн', 'Разработка'],
  },
  {
    number: '02',
    icon: MousePointer2,
    title: 'Лендинги',
    description:
      'Точная посадочная страница под конкретную услугу, запуск продукта или рекламную кампанию.',
    tags: ['Один оффер', 'Быстрый запуск'],
  },
  {
    number: '03',
    icon: ShoppingBag,
    title: 'Интернет-магазины',
    description:
      'Удобный каталог и путь к покупке — с учётом ассортимента, доставки и привычек ваших покупателей.',
    tags: ['Каталог', 'Корзина', 'Мобильная версия'],
  },
  {
    number: '04',
    icon: Palette,
    title: 'Редизайн',
    description:
      'Обновим визуальный язык и логику сайта, сохранив сильные стороны вашего бизнеса.',
    tags: ['Аудит', 'Новая система', 'Миграция'],
  },
  {
    number: '05',
    icon: LifeBuoy,
    title: 'Поддержка',
    description:
      'Обновления, небольшие улучшения и помощь после запуска — чтобы сайт оставался в форме.',
    tags: ['Обновления', 'Забота', 'Развитие'],
  },
]

const projects = [
  {
    number: '01',
    type: 'Концепт сайта кафе',
    title: 'Точка встречи',
    category: 'Кафе · Алматы',
    image:
      'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85',
    alt: 'Кофейный интерьер как визуальная основа демо-концепта сайта кафе',
    className: 'project-image-cafe',
  },
  {
    number: '02',
    type: 'Концепт онлайн-магазина',
    title: 'Тихий уход',
    category: 'Уход за кожей · демо',
    image:
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1200&q=85',
    alt: 'Минималистичные средства ухода для демо-концепта интернет-магазина',
    className: 'project-image-care',
  },
  {
    number: '03',
    type: 'Концепт сайта недвижимости',
    title: 'Линия дома',
    category: 'Архитектура · демо',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    alt: 'Современный жилой интерьер для демо-концепта сайта недвижимости',
    className: 'project-image-home',
  },
]

const reasons = [
  {
    number: '01',
    title: 'Сначала смысл',
    text: 'Разбираемся в задаче, аудитории и предложении до того, как открываем Figma.',
  },
  {
    number: '02',
    title: 'Без лишнего',
    text: 'Каждый экран и элемент интерфейса работает на понятную цель.',
  },
  {
    number: '03',
    title: 'Прозрачный процесс',
    text: 'Вы знаете, что происходит, кто за что отвечает и какой следующий шаг.',
  },
  {
    number: '04',
    title: 'Рядом после запуска',
    text: 'Передаём проект и остаёмся на связи, если сайту нужна поддержка или развитие.',
  },
]

const processSteps = [
  {
    number: '01',
    icon: MessageCircle,
    title: 'Знакомимся',
    text: 'Обсуждаем бизнес, цели, сроки и ожидания. Без обязательств и сложных брифов.',
    timing: 'Звонок или переписка',
  },
  {
    number: '02',
    icon: LayoutTemplate,
    title: 'Собираем основу',
    text: 'Уточняем структуру, содержание и визуальное направление, фиксируем объём работ.',
    timing: 'Структура и концепция',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Дизайним и создаём',
    text: 'Согласуем макеты, разрабатываем адаптивный сайт и проверяем его на устройствах.',
    timing: 'Дизайн и разработка',
  },
  {
    number: '04',
    icon: Sparkles,
    title: 'Запускаем',
    text: 'Проверяем детали, публикуем сайт и передаём вам всё необходимое для работы.',
    timing: 'Проверка и запуск',
  },
]

const packages = [
  {
    name: 'START',
    description: 'Одностраничный сайт для презентации бизнеса или услуги.',
    price: '35 000',
    unit: '₸',
    features: [
      'Одностраничный сайт',
      'До 5 смысловых блоков',
      'Адаптация под смартфоны',
      'Контакты и WhatsApp',
      'Форма заявки',
    ],
  },
  {
    name: 'BUSINESS',
    description: 'Сайт компании с основными страницами и разделами.',
    price: '65 000',
    unit: '₸',
    features: [
      'До 4 страниц',
      'Услуги и галерея',
      'Адаптивный дизайн',
      'Форма заявки',
      'WhatsApp',
    ],
    featured: true,
  },
  {
    name: 'PREMIUM',
    description: 'Индивидуальный сайт с расширенными возможностями.',
    price: '99 000',
    unit: '₸',
    features: [
      'До 6 страниц',
      'Индивидуальный дизайн',
      'Анимации',
      'Расширенные формы',
      'Дополнительные функции по техническому заданию',
    ],
  },
  {
    name: 'Интернет-магазины и CRM',
    description: 'Сложные проекты и интеграции с индивидуальным расчётом.',
    price: '120 000',
    pricePrefix: 'от',
    unit: '₸',
    features: [
      'Интернет-магазины',
      'Интеграции с CRM',
      'Индивидуальный расчёт',
    ],
  },
]

const faqs = [
  {
    question: 'Сколько времени занимает создание сайта?',
    answer:
      'Одностраничный сайт обычно занимает 3–5 недель, сайт компании — от 5–8 недель. Срок зависит от объёма, согласований и готовности материалов. Точный календарь зафиксируем после обсуждения задачи.',
  },
  {
    question: 'Работаете ли вы с компаниями не из Алматы?',
    answer:
      'Да. Работаем дистанционно с компаниями по всему Казахстану: проводим встречи онлайн, согласуем этапы в удобном формате и остаёмся на связи в течение проекта.',
  },
  {
    question: 'Что нужно подготовить перед стартом?',
    answer:
      'Достаточно рассказать, чем занимается компания и чего хочется достичь. Материалы, структуру и список нужного контента поможем собрать вместе.',
  },
  {
    question: 'Можно ли внести правки после запуска?',
    answer:
      'Да. Перед запуском есть этап проверки и согласования. После публикации можно подключить поддержку или отдельно обсудить новые задачи.',
  },
  {
    question: 'Как формируется итоговая стоимость?',
    answer:
      'START — 35 000 ₸, BUSINESS — 65 000 ₸, PREMIUM — 99 000 ₸. Интернет-магазины и CRM — от 120 000 ₸ с индивидуальным расчётом. Итоговая стоимость зависит от сложности проекта, структуры, функциональности, интеграций и объёма контента — после обсуждения подготовим смету.',
  },
]

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className={`section-heading reveal${light ? ' section-heading-light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export function HeroSection() {
  return (
    <section className="hero-section" id="top">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="status-dot" />
            Digital-студия · Казахстан
          </p>
          <h1>
            <span className="hero-headline-static">Сайты, которые</span>
            <br />
            <span className="hero-phrase-window" aria-hidden="true">
              <span className="hero-phrase">
                привлекают клиентов<span className="accent-dot">.</span>
              </span>
              <span className="hero-phrase">
                помогают бизнесу расти<span className="accent-dot">.</span>
              </span>
              <span className="hero-phrase">
                автоматизируют процессы<span className="accent-dot">.</span>
              </span>
            </span>
            <span className="sr-only">
              привлекают клиентов, помогают бизнесу расти и автоматизируют
              процессы.
            </span>
          </h1>
          <p className="hero-description">
            Создаём продуманные сайты для бизнеса — от первой идеи до запуска и
            поддержки.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#contact">
              Обсудить ваш проект <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <a className="text-link" href="#projects">
              Смотреть концепты <ArrowDown size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="hero-proof">
            <span className="proof-mark" aria-hidden="true">
              <Workflow size={19} />
            </span>
            <p>
              Один внимательный процесс
              <br />
              <span>для бизнеса по всему Казахстану</span>
            </p>
          </div>
        </div>

        <div className="hero-visual" aria-label="Визуальный концепт сайта">
          <div className="hero-photo">
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1500&q=90"
              alt="Светлое современное рабочее пространство"
              fetchPriority="high"
            />
            <div className="hero-photo-shade" />
            <div className="hero-image-note">
              <span>ИДЕЯ → ФОРМА → РОСТ</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </div>
          </div>
          <div className="hero-float-card">
            <span className="float-icon">
              <Sparkles size={16} aria-hidden="true" />
            </span>
            <div>
              <strong>Дизайн со смыслом</strong>
              <span>Красота, которая помогает</span>
            </div>
            <ArrowUpRight size={15} aria-hidden="true" />
          </div>
          <span className="hero-coordinate">43° 14′ N&nbsp; / &nbsp;76° 57′ E</span>
          <span className="hero-vertical-label">DIGITAL WITH INTENTION</span>
        </div>
      </div>
      <div className="container hero-bottom">
        <span>Независимая веб-студия</span>
        <span>От стратегии до поддержки</span>
        <a href="#services">
          Изучить возможности <ArrowDownRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

export function ServicesSection() {
  return (
    <section className="section services-section" id="services">
      <div className="container">
        <SectionHeading
          eyebrow="ЧТО МЫ ДЕЛАЕМ"
          title={
            <>
              Цифровая форма
              <br />
              для вашего бизнеса
            </>
          }
          description="Выбираем решение под задачу — и доводим его до результата."
        />
        <div className="service-grid">
          {services.map(({ number, icon: Icon, title, description, tags }) => (
            <article className="service-card reveal" key={number}>
              <div className="service-card-top">
                <span>{number}</span>
                <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="tag-row">
                {tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="service-note reveal">
          <span className="note-line" />
          <p>
            Не знаете, какой формат выбрать? <strong>Начнём с разговора.</strong>
          </p>
          <a href="#contact" aria-label="Обсудить подходящий формат сайта">
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

export function ProjectsSection() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="projects-heading">
          <SectionHeading
            eyebrow="ВИЗУАЛЬНОЕ НАПРАВЛЕНИЕ"
            title={
              <>
                Идеи в
                <br />
                цифровой форме
              </>
            }
            description="Подборка демонстрационных концептов — пример того, как может выглядеть сайт для разных сфер."
          />
          <span className="demo-label">
            <span className="status-dot" /> ДЕМО-КОНЦЕПТЫ
          </span>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article
              className={`project-card reveal ${index === 0 ? 'project-card-large' : ''}`}
              key={project.number}
            >
              <div className={`project-image ${project.className}`}>
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  decoding="async"
                />
                <span className="project-index">КОНЦЕПТ {project.number}</span>
                <span className="project-open" aria-hidden="true">
                  <ArrowUpRight size={19} />
                </span>
                <div className={`project-ui project-ui-${index + 1}`} aria-hidden="true">
                  <span className="project-ui-brand">
                    {index === 0 ? 'tточка' : index === 1 ? 'тихий' : 'линия'}
                  </span>
                  <span className="project-ui-title">
                    {index === 0
                      ? 'Место, куда хочется вернуться'
                      : index === 1
                        ? 'Уход без лишнего'
                        : 'Пространство для жизни'}
                  </span>
                  <span className="project-ui-link">
                    {index === 0 ? 'НАШЕ МЕНЮ' : index === 1 ? 'КОЛЛЕКЦИЯ' : 'О ПРОЕКТЕ'}
                    <ArrowRight size={12} />
                  </span>
                </div>
              </div>
              <div className="project-meta">
                <div>
                  <span>{project.type}</span>
                  <h3>{project.title}</h3>
                </div>
                <span className="project-category">{project.category}</span>
              </div>
            </article>
          ))}
        </div>
        <p className="project-disclaimer">
          Все проекты в этом разделе — визуальные концепты, созданные для
          демонстрации направления. Это не клиентские кейсы.
        </p>
      </div>
    </section>
  )
}

export function WhySection() {
  return (
    <section className="section why-section" id="approach">
      <div className="container why-layout">
        <div className="why-intro reveal">
          <span className="eyebrow">ПОЧЕМУ FORMA</span>
          <h2>
            Хороший сайт —
            <br />
            это <span>ясность</span>
            <br />
            в каждой детали.
          </h2>
          <p>
            Мы соединяем стратегию, дизайн и разработку в один цельный процесс.
            Так цифровой опыт становится продолжением вашего бизнеса.
          </p>
          <a className="text-link" href="#contact">
            Давайте познакомимся <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="reason-list">
          {reasons.map((reason) => (
            <article className="reason-row reveal" key={reason.number}>
              <span className="reason-number">{reason.number}</span>
              <div>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </div>
              <ArrowUpRight size={16} aria-hidden="true" />
            </article>
          ))}
          <div className="why-stamp" aria-hidden="true">
            <span>С МЫСЛОМ</span>
            <span>И ВНИМАНИЕМ</span>
            <ArrowDownRight size={22} />
          </div>
        </div>
      </div>
    </section>
  )
}

export function ProcessSection() {
  return (
    <section className="section process-section">
      <div className="container">
        <SectionHeading
          eyebrow="КАК МЫ РАБОТАЕМ"
          title={
            <>
              Прозрачно.
              <br />
              От первого слова до запуска.
            </>
          }
          description="Делим большую задачу на ясные этапы, чтобы вы всегда понимали, что происходит."
        />
        <div className="process-grid">
          {processSteps.map(({ number, icon: Icon, title, text, timing }) => (
            <article className="process-card reveal" key={number}>
              <div className="process-card-top">
                <span>{number}</span>
                <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="process-timing">{timing}</span>
            </article>
          ))}
        </div>
        <div className="process-footnote">
          <span className="process-footnote-icon">
            <Check size={15} aria-hidden="true" />
          </span>
          <p>Понятные этапы, согласования и стоимость — до начала работ.</p>
        </div>
      </div>
    </section>
  )
}

export function PricingSection() {
  return (
    <section className="section pricing-section" id="pricing">
      <div className="container">
        <div className="pricing-header">
          <SectionHeading
            eyebrow="СТОИМОСТЬ"
            title={
              <>
                Понятный ориентир.
                <br />
                Точный расчёт — после знакомства.
              </>
            }
            description="Итоговая стоимость зависит от сложности проекта, структуры и функциональности."
          />
          <span className="price-note">
            Все цены — в тенге
            <br />
            итоговая стоимость зависит от сложности проекта
          </span>
        </div>
        <div className="pricing-grid">
          {packages.map((item) => (
            <article
              className={`price-card reveal${item.featured ? ' price-card-featured' : ''}`}
              key={item.name}
            >
              {item.featured && <span className="price-badge">ЧАСТЫЙ ВЫБОР</span>}
              <span className="price-name">{item.name}</span>
              <p className="price-description">{item.description}</p>
              <div className="price-value">
                {item.pricePrefix && <span>{item.pricePrefix}</span>}{' '}
                {item.price} <small>{item.unit}</small>
              </div>
              <span className="price-divider" />
              <ul>
                {item.features.map((feature) => (
                  <li key={feature}>
                    <Check size={15} aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              <a className="price-link" href="#contact">
                Обсудить пакет <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <p className="pricing-disclaimer">
          Итоговая стоимость зависит от сложности проекта, объёма работ и
          требований к функциональности. Дополнительные сервисы и комиссии
          сторонних платформ рассчитываются отдельно.
        </p>
      </div>
    </section>
  )
}

export function FaqSection() {
  const [openQuestion, setOpenQuestion] = useState(0)

  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-layout">
        <div className="faq-intro reveal">
          <span className="eyebrow">ЕСТЬ ВОПРОСЫ?</span>
          <h2>
            Давайте
            <br />
            проясним.
          </h2>
          <p>Не нашли ответ? Напишите нам — разберёмся вместе.</p>
          <a className="text-link" href="#contact">
            Задать вопрос <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = openQuestion === index
            const panelId = `faq-answer-${index}`

            return (
              <article className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenQuestion(isOpen ? -1 : index)}
                  >
                    <span>{item.question}</span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  className="faq-answer"
                  id={panelId}
                  hidden={!isOpen}
                >
                  <p>{item.answer}</p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const business = formData.get('business') || 'Не указано'
    const phone = formData.get('phone')
    const format = formData.get('format')
    const message = formData.get('message')
    const text = [
      'Здравствуйте! Хочу обсудить проект с FORMA.',
      `Имя: ${name}`,
      `Название бизнеса / проекта: ${business}`,
      `Телефон: ${phone}`,
      `Услуга: ${format}`,
      `Задача: ${message}`,
    ].join('\n')

    window.open(
      `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  return (
    <section className="contact-section" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy reveal">
          <span className="eyebrow">ВАША ИДЕЯ — ХОРОШЕЕ НАЧАЛО</span>
          <h2>
            Расскажите,
            <br />
            что задумали<span>.</span>
          </h2>
          <p>
            Обсудим задачу, подскажем направление и подготовим следующий шаг.
            Без давления и обязательств.
          </p>
          <a
            className="whatsapp-link"
            href={`https://wa.me/${CONTACT.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Написать в WhatsApp: ${CONTACT.whatsappDisplay}`}
          >
            <span className="whatsapp-icon">
              <MessageCircle size={18} aria-hidden="true" />
            </span>
            <span>
              <small>НАПИСАТЬ НАПРЯМУЮ</small>
              WhatsApp · {CONTACT.whatsappDisplay}
            </span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a className="contact-email" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email} <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <span className="contact-region">Работаем по всему Казахстану</span>
        </div>

        <form className="contact-form reveal" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span>01 — СТАРТ ПРОЕКТА</span>
            <p>Пара деталей — и мы сможем начать разговор.</p>
          </div>
          <label>
            <span>Как к вам обращаться?</span>
            <input
              autoComplete="name"
              name="name"
              placeholder="Ваше имя"
              required
            />
          </label>
          <label>
            <span>Название бизнеса или проекта</span>
            <input
              autoComplete="organization"
              name="business"
              placeholder="Название (необязательно)"
            />
          </label>
          <label>
            <span>Номер для связи</span>
            <input
              autoComplete="tel"
              name="phone"
              type="tel"
              placeholder="+7 (___) ___-__-__"
              required
            />
          </label>
          <label>
            <span>Что нужно сделать?</span>
            <select name="format" defaultValue="" required>
              <option value="" disabled>
                Выберите формат проекта
              </option>
              <option>Сайт для бизнеса</option>
              <option>Лендинг</option>
              <option>Интернет-магазин</option>
              <option>Редизайн или поддержка</option>
              <option>Пока хочу обсудить</option>
            </select>
          </label>
          <label>
            <span>Коротко о задаче</span>
            <textarea
              name="message"
              placeholder="Что важно учесть?"
              rows="3"
              required
            />
          </label>
          <button className="button button-primary form-submit" type="submit">
            Продолжить в WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
          </button>
          <p className="form-privacy">
            Нажимая на кнопку, вы откроете WhatsApp с подготовленным сообщением.
            Оно будет отправлено только после вашего подтверждения.
          </p>
        </form>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <a className="wordmark footer-wordmark" href="#top">
          FORMA<span>.</span>
          <small>digital studio</small>
        </a>
        <p>Создаём сайты, которые помогают бизнесу двигаться вперёд.</p>
        <a className="footer-top" href="#top">
          Наверх <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} FORMA digital studio</span>
        <span>Казахстан · Работаем онлайн</span>
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
      </div>
    </footer>
  )
}
