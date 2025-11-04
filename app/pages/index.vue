<template>
  <div class="portfolio-page">
    <header class="hero" role="banner">
      <div class="hero-container">
        <aside class="profile-section" aria-labelledby="profile-title">
          <NuxtImg src="/profile-photo.webp" alt="Портрет Крастелева Антона - веб-разработчика"
            class="profile-image" :width="300" :height="300" format="webp" quality="85" loading="eager"
            fetchpriority="high" />
        </aside>

        <div class="hero-content">
          <h1 id="profile-title" class="hero-title">
            Антон Крастелев
          </h1>
          <h2 class="hero-subtitle">
            Senior Frontend developer
          </h2>
          <p class="hero-description">
            Создаю современные веб-приложения с фокусом на производительность,
            доступность и пользовательский опыт. Специализируюсь на Vue.js, Nuxt.js, TypeScript и современных фронтенд-технологиях.
          </p>

          <nav class="social-links" aria-label="Социальные сети и контакты">
            <UButton icon="i-heroicons-envelope" to="mailto:krastelev.anton@outlook.com" variant="outline" size="lg"
              class="contact-btn" external rel="noopener">
              Связаться
            </UButton>
            <UButton icon="i-simple-icons-github" to="https://github.com/KrastelevAntonDev" variant="ghost" size="lg" external
              rel="noopener" aria-label="GitHub профиль" />
            <UButton icon="i-simple-icons-linkedin" to="https://linkedin.com/in/anton-krastelev" variant="ghost" size="lg"
              external rel="noopener" aria-label="LinkedIn профиль" />
            <UButton icon="i-simple-icons-telegram" to="https://t.me/krasmag" variant="ghost" size="lg" external
              rel="noopener" aria-label="Telegram" />
          </nav>
        </div>
      </div>
    </header>

    <section class="about-section" aria-labelledby="about-title">
      <div class="container">
        <h2 id="about-title" class="section-title">О себе</h2>
        <div class="about-grid">
          <article class="about-content">
            <p class="about-text">
              Привет! Я Антон Крастелев, веб-разработчик с 4+ летним опытом создания
              высококачественных сайтов. Моя страсть - превращение
              сложных бизнес-задач в элегантные и интуитивно понятные интерфейсы.
            </p>
            <p class="about-text">
              В компании где я работаю я максимально вовлечен и помогаю им достигать 
              технических целей через инновационные решения и современные технологии. 
              Постоянно изучаю новые инструменты и методологии.
            </p>
          </article>

          <aside class="skills-sidebar">
            <h3 class="skills-title">Основные навыки</h3>
            <div class="skills-grid">
              <UBadge v-for="skill in mainSkills" :key="skill" :label="skill" variant="solid" size="md"
                class="skill-badge" />
            </div>
          </aside>
        </div>
      </div>
    </section>

    <section class="portfolio-section" aria-labelledby="portfolio-title">
      <div class="container">
        <h2 id="portfolio-title" class="section-title">Избранные проекты</h2>

        <div class="projects-grid">
          <article v-for="project in featuredProjects" :key="project.id" class="project-card" itemscope
            itemtype="https://schema.org/CreativeWork">
            <div class="project-image-wrapper">
              <NuxtImg :src="project.image" :alt="project.imageAlt" class="project-image" :width="400" :height="250"
                format="webp" quality="80" loading="lazy" itemprop="image" />
              <div class="project-overlay">
                <UButton :to="project.demoUrl" variant="solid" size="sm" external rel="noopener" class="project-btn">
                  Демо
                </UButton>
                <UButton :to="project.githubUrl" variant="outline" size="sm" external rel="noopener"
                  class="project-btn">
                  GitHub
                </UButton>
              </div>
            </div>

            <div class="project-content">
              <h3 class="project-title" itemprop="name">{{ project.title }}</h3>
              <p class="project-description" itemprop="description">
                {{ project.description }}
              </p>

              <div class="project-tech">
                <UBadge v-for="tech in project.technologies" :key="tech" :label="tech" variant="outline" size="sm"
                  class="tech-badge" />
              </div>

              <meta itemprop="author" :content="authorName" />
              <meta itemprop="dateCreated" :content="project.createdDate" />
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="experience-section" aria-labelledby="experience-title">
      <div class="container">
        <h2 id="experience-title" class="section-title">Опыт работы</h2>

        <div class="timeline">
          <article v-for="job in workExperience" :key="job.id" class="timeline-item" itemscope
            itemtype="https://schema.org/WorkExperience">
            <div class="timeline-marker" aria-hidden="true"></div>
            <div class="timeline-content">
              <h3 class="job-title" itemprop="jobTitle">{{ job.title }}</h3>
              <h4 class="company-name" itemprop="hiringOrganization">{{ job.company }}</h4>
              <time class="job-period" :datetime="job.period" itemprop="datePublished">
                {{ job.period }}
              </time>
              <p class="job-description" itemprop="description">{{ job.description }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="contact-section" aria-labelledby="contact-title">
      <div class="container">
        <h2 id="contact-title" class="section-title">Давайте сотрудничать</h2>

        <div class="contact-content">
          <p class="contact-description">
            Готов обсудить ваш проект или новые возможности сотрудничества.
            Свяжитесь со мной любым удобным способом.
          </p>

          <div class="contact-methods">
            <address class="contact-info">
              <div class="contact-item">
                <UIcon name="i-heroicons-envelope" class="contact-icon" />
                <a href="mailto:krastelev.anton@outlook.com" class="contact-link">
                  krastelev.anton@outlook.com
                </a>
              </div>
              <div class="contact-item">
                <UIcon name="i-heroicons-phone" class="contact-icon" />
                <a href="tel:+79778256323" class="contact-link">
                  +7 (977) 825-63-23 
                </a>
              </div>
              <div class="contact-item">
                <UIcon name="i-heroicons-map-pin" class="contact-icon" />
                <span class="contact-text">Москва, Россия</span>
              </div>
            </address>
          </div>
        </div>
      </div>
    </section>

    <footer class="site-footer" role="contentinfo">
      <div class="container">
        <div class="footer-content">
          <p class="copyright">
            © {{ currentYear }} Антон Крастелев. Все права защищены.
          </p>
          <p class="footer-note">
            Создано с ❤️ на Vue.js & Nuxt.js
          </p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script lang="ts" setup>
useSeoMeta({
  title: 'Антон Крастелев - Frontend-разработчик | Портфолио',
  description: 'Портфолио Антона Крастелева - опытного веб-разработчика, специализирующегося на Vue.js, Node.js и современных фронтенд-технологиях. Создание высококачественных веб-приложений.',
  keywords: 'веб-разработчик, frontend разработчик, Vue.js, Node.js, UI/UX дизайн, фронтенд, портфолио, Москва',
  author: 'Антон Крастелев',
  creator: 'Антон Крастелев',
  publisher: 'Антон Крастелев',
  robots: 'index, follow',

  ogTitle: 'Антон Крастелев - Frontend-разработчик',
  ogDescription: 'Опытный веб-разработчик с 4-летним стажем. Создаю современные веб-приложения с фокусом на производительность и UX.',
  ogImage: '/profile-photo.webp',
  ogImageAlt: 'Портрет Антона Крастелева - веб-разработчика',
  ogType: 'website',
  ogLocale: 'ru_RU',
  ogSiteName: 'Портфолио Антона Крастелева',
  ogUrl: 'https://krastelevanton.dev',

  twitterCard: 'summary_large_image',
  twitterTitle: 'Антон Крастелев - Frontend-разработчик',
  twitterDescription: 'Портфолио опытного веб-разработчика. Vue.js, Node.js, современные технологии.',
  twitterImage: '/profile-photo.webp',
  twitterImageAlt: 'Портрет Антона Крастелева',

  themeColor: '#0070f3',
  colorScheme: 'dark light',
  viewport: 'width=device-width, initial-scale=1',
  charset: 'utf-8'
})

// Structured Data
useHead({
   htmlAttrs: {
    lang: 'en'
  },
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Антон Крастелев',
        jobTitle: 'Frontend-разработчик',
        description: 'Опытный веб-разработчик с 4-летним стажем, специализирующийся на Vue.js, Node.js и современных фронтенд-технологиях',
        image: '/profile-photo.webp',
        email: 'krastelev.anton@outlook.com',
        telephone: '+79778256323',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Москва',
          addressCountry: 'RU'
        },
        sameAs: [
          'https://github.com/KrastelevAntonDev',
          'https://www.linkedin.com/in/anton-krastelev/',
          'https://t.me/krasmag'
        ],
        knowsAbout: [
          'Web Development',
          'Vue.js',
          'Nuxt.js',
          'Node.js',
          'TypeScript',
          'Frontend Development',
        ]
      })
    }
  ]
})

// Reactive data
const authorName = 'Антон Крастелев'
const currentYear = new Date().getFullYear()

const mainSkills = ref([
  'Vue.js', 'Nuxt.js', 'TypeScript', 'Node.js',
  'Express.js', 'MongoDB', 'Docker',
  'AWS', 'Git', 'Figma'
])
type Project = {
  id: number
  title: string
  description: string
  image: string
  imageAlt: string
  demoUrl: string
  githubUrl: string
  technologies: string[]
  createdDate?: string
}
const featuredProjects = ref<Project[]>([
  // Заполнить надо бы ) Пример:
  {
    id: 1,
    title: 'Платформа для онлайн-курсов',
    description: 'Разработка платформы для создания и управления онлайн-курсами с использованием Vue.js и Node.js.',
    image: '/projects/online-courses-platform.webp',
    imageAlt: 'Скриншот платформы для онлайн-курсов',
    demoUrl: 'https://online-courses.example.com',
    githubUrl: 'https://github.com/KrastelevAntonDev/online-courses-platform',
    technologies: []
  }
])

const workExperience = ref([
  {
    id: 1,
    title: 'Senior Frontend-разработчик',
    company: 'Plonq',
    period: 'Февраль 2024 — настоящее время',
    description: `- Внедрил и развивал личный кабинет на Nuxt.js (SSR) + Vue 3 (Composition API) + TypeScript + Pinia; обеспечил улучшение SEO и производительности.  
- Сократил время обновления контента в личном кабинете на 30% за счёт реорганизации данных и lazy-loading компонентов.  
- Увеличил активную базу пользователей на 100% за 2 года (работа по оптимизации UX и микро-показателей конверсии).  
- Руководил код-ревью, внедрил стандарты (ESLint/Prettier), подготовил документацию для быстрого онбординга.`,
  }
  ,
  {
    id: 2,
    title: 'Middle Frontend-разработчик',
    company: 'Plonq',
    period: 'Февраль 2023 — Февраль 2024',
    description: `- Разрабатывал лендинги и админ-панели на Vue.js и Tailwind CSS; улучшил UX, что привело к +15% конверсии лендинга.  
- Настроил аналитику (Google Analytics), провел A/B гипотезы, повышающие вовлечённость; рост новых пользователей +40% в результате совместных маркетинговых улучшений.`,
  },
  {
    id: 3,
    title: 'Frontend-разработчик',
    company: 'Plonq',
    period: 'Февраль 2022 — Февраль 2023',
    description: `- Разрабатывал веб-интерфейсы, обеспечивал адаптивность и кроссбраузерную совместимость; ускорил загрузку сайта на 20% через оптимизацию сборки (Webpack) и критического CSS.
- Реализовал карту продаж на Vue 3 + Yandex Maps API.`,
  }
])
</script>

<style lang="scss" scoped>
:root {
  --primary-color: #0070f3;
  --primary-hover: #0051cc;
  --secondary-color: #667eea;
  --accent-color: #f093fb;
  --text-primary: #1a202c;
  --text-secondary: #4a5568;
  --text-muted: #718096;
  --background-primary: #ffffff;
  --background-secondary: #f7fafc;
  --background-accent: #edf2f7;
  --border-color: #e2e8f0;
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.15);
  --border-radius: 0.5rem;
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

@media (prefers-color-scheme: dark) {
  :root {
    --text-primary: #f7fafc;
    --text-secondary: #e2e8f0;
    --text-muted: #a0aec0;
    --background-primary: #1a202c;
    --background-secondary: #2d3748;
    --background-accent: #4a5568;
    --border-color: #4a5568;
  }
}

.portfolio-page {
  min-height: 100vh;
  background: var(--background-primary);
  color: var(--text-primary);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  line-height: 1.6;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, var(--background-primary) 0%, var(--background-secondary) 100%);
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 30% 20%, rgba(112, 147, 234, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 80%, rgba(240, 147, 251, 0.1) 0%, transparent 50%);
    pointer-events: none;
  }

  .hero-container {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 4rem;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 1.5rem;
    position: relative;
    z-index: 1;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: 2rem;
      text-align: center;
    }
  }
}

.profile-section {
  display: flex;
  justify-content: center;

  .profile-image {
    width: 300px;
    height: 300px;
    border-radius: 50%;
    object-fit: cover;
    box-shadow: var(--shadow-xl);
    transition: var(--transition);
    border: 4px solid var(--background-primary);

    &:hover {
      transform: scale(1.05);
      box-shadow: 0 25px 50px rgba(0, 112, 243, 0.25);
    }

    @media (max-width: 768px) {
      width: 200px;
      height: 200px;
    }
  }
}

.hero-content {
  .hero-title {
    font-size: clamp(2.5rem, 5vw, 4rem);
    font-weight: 800;
    margin-bottom: 0.5rem;
    background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    line-height: 1.2;
  }

  .hero-subtitle {
    font-size: clamp(1.25rem, 3vw, 1.875rem);
    font-weight: 600;
    color: var(--text-secondary);
    margin-bottom: 1.5rem;
  }

  .hero-description {
    font-size: 1.125rem;
    color: var(--text-muted);
    margin-bottom: 2rem;
    max-width: 600px;
  }
}

.social-links {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;

  .contact-btn {
    background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
    border: none;

    &:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-lg);
    }
  }
}

.section-title {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  text-align: center;
  margin-bottom: 3rem;
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -0.5rem;
    left: 50%;
    transform: translateX(-50%);
    width: 4rem;
    height: 4px;
    background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
    border-radius: 2px;
  }
}

.about-section {
  padding: 5rem 0;
  background: var(--background-secondary);

  .about-grid {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 3rem;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
  }

  .about-content {
    .about-text {
      font-size: 1.125rem;
      color: var(--text-secondary);
      margin-bottom: 1.5rem;

      &:last-child {
        margin-bottom: 0;
      }
    }
  }

  .skills-sidebar {
    .skills-title {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 1.5rem;
      color: var(--text-primary);
    }

    .skills-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .skill-badge {
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
      border: none;
      color: white;
      transition: var(--transition);

      &:hover {
        transform: translateY(-2px);
        box-shadow: var(--shadow-md);
      }
    }
  }
}

.portfolio-section {
  padding: 5rem 0;

  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2rem;
  }

  .project-card {
    background: var(--background-primary);
    border-radius: var(--border-radius);
    overflow: hidden;
    box-shadow: var(--shadow-md);
    transition: var(--transition);
    border: 1px solid var(--border-color);

    &:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-xl);
    }
  }

  .project-image-wrapper {
    position: relative;
    overflow: hidden;

    .project-image {
      width: 100%;
      height: 250px;
      object-fit: cover;
      transition: var(--transition);
    }

    .project-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      opacity: 0;
      transition: var(--transition);
    }

    &:hover {
      .project-image {
        transform: scale(1.1);
      }

      .project-overlay {
        opacity: 1;
      }
    }
  }

  .project-content {
    padding: 1.5rem;

    .project-title {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 0.75rem;
      color: var(--text-primary);
    }

    .project-description {
      color: var(--text-secondary);
      margin-bottom: 1rem;
      line-height: 1.6;
    }

    .project-tech {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .tech-badge {
      font-size: 0.75rem;
      border-color: var(--border-color);
      color: var(--text-muted);
    }
  }
}

.experience-section {
  padding: 5rem 0;
  background: var(--background-secondary);

  .timeline {
    max-width: 800px;
    margin: 0 auto;
    position: relative;

    &::before {
      content: '';
      position: absolute;
      left: 2rem;
      top: 0;
      bottom: 0;
      width: 2px;
      background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);

      @media (max-width: 768px) {
        left: 1rem;
      }
    }
  }

  .timeline-item {
    position: relative;
    padding-left: 5rem;
    margin-bottom: 3rem;

    @media (max-width: 768px) {
      padding-left: 3rem;
    }

    .timeline-marker {
      position: absolute;
      left: 1.5rem;
      top: 0.5rem;
      width: 1rem;
      height: 1rem;
      background: var(--primary-color);
      border-radius: 50%;
      border: 3px solid var(--background-secondary);

      @media (max-width: 768px) {
        left: 0.5rem;
      }
    }

    .timeline-content {
      background: var(--background-primary);
      padding: 1.5rem;
      border-radius: var(--border-radius);
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--border-color);

      .job-title {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--text-primary);
        margin-bottom: 0.25rem;
      }

      .company-name {
        font-size: 1rem;
        font-weight: 500;
        color: var(--primary-color);
        margin-bottom: 0.5rem;
      }

      .job-period {
        font-size: 0.875rem;
        color: var(--text-muted);
        margin-bottom: 1rem;
        display: block;
      }

      .job-description {
        color: var(--text-secondary);
        line-height: 1.6;
      }
    }
  }
}

.contact-section {
  padding: 5rem 0;

  .contact-content {
    max-width: 600px;
    margin: 0 auto;
    text-align: center;

    .contact-description {
      font-size: 1.125rem;
      color: var(--text-secondary);
      margin-bottom: 2rem;
    }
  }

  .contact-info {
    font-style: normal;

    .contact-item {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.75rem;
      margin-bottom: 1rem;

      .contact-icon {
        color: var(--primary-color);
        font-size: 1.25rem;
      }

      .contact-link {
        color: var(--text-primary);
        text-decoration: none;
        transition: var(--transition);

        &:hover {
          color: var(--primary-color);
        }
      }

      .contact-text {
        color: var(--text-secondary);
      }
    }
  }
}

.site-footer {
  background: var(--background-secondary);
  padding: 2rem 0;
  border-top: 1px solid var(--border-color);

  .footer-content {
    text-align: center;
    color: var(--text-muted);

    .copyright {
      margin-bottom: 0.5rem;
    }

    .footer-note {
      font-size: 0.875rem;
    }
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(2rem);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in-up {
  animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

@media (max-width: 768px) {
  .container {
    padding: 0 1rem;
  }

  .about-section,
  .portfolio-section,
  .experience-section,
  .contact-section {
    padding: 3rem 0;
  }

  .projects-grid {
    grid-template-columns: 1fr;
  }
}

@media (prefers-contrast: high) {
  :root {
    --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.3);
    --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.3);
    --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.3);
    --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.4);
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

:focus-visible {
  outline: 2px solid var(--primary-color);
  outline-offset: 2px;
}

@media print {
  .hero {
    min-height: auto;
    padding: 2rem 0;
  }

  .project-overlay,
  .social-links {
    display: none;
  }

  .project-image {
    filter: grayscale(100%);
  }
}
</style>