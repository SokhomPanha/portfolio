<template>
  <section id="portfolio" class="section portfolio">
    <div class="container">
      <div class="section-header reveal" ref="headerRef">
        <h2 class="section-title">My Portfolio</h2>
        <div class="section-underline"></div>
        <p class="section-subtitle">A showcase of my security labs, projects, and development work.</p>
      </div>

      <div class="portfolio-filters reveal" ref="filtersRef">
        <button
          v-for="filter in filters"
          :key="filter.value"
          :class="['btn', activeFilter === filter.value ? 'btn-primary' : 'btn-ghost']"
          @click="activeFilter = filter.value"
        >
          {{ filter.label }}
        </button>
      </div>

      <div class="portfolio-grid">
        <div
          v-for="(item, i) in filteredItems"
          :key="item.id"
          class="portfolio-item reveal"
          :class="'reveal-delay-' + (i % 4)"
          :ref="(el) => setPortfolioRef(el, item.id)"
        >
          <div class="portfolio-image">
            <img :src="item.image" :alt="item.title" loading="lazy" />
            <div class="portfolio-overlay">
              <div class="portfolio-overlay-content">
                <a :href="item.link" class="btn btn-primary">View Project</a>
                <a :href="item.link" class="btn btn-ghost" style="color: white;">Details</a>
              </div>
            </div>
          </div>
          <div class="portfolio-info">
            <div class="portfolio-meta">
              <span class="badge">{{ item.category }}</span>
            </div>
            <h3 class="portfolio-title">{{ item.title }}</h3>
            <p class="portfolio-description">{{ item.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal.js'
import itcBankImg from '../assets/ITC-bank.png'
import juiceShopImg from '../assets/JuiceShop.png'
import portfolioImg from '../assets/Portfolio.png'
import comicStoreImg from '../assets/ComicStore.png'
import nearmeSocialImg from '../assets/Nearme_Social.png'

const { observe } = useScrollReveal()
const activeFilter = ref('all')
const headerRef = ref(null)
const filtersRef = ref(null)
const portfolioRefs = ref(new Map())

function setPortfolioRef(el, id) {
  if (el) {
    portfolioRefs.value.set(id, el)
  } else {
    portfolioRefs.value.delete(id)
  }
}

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Security', value: 'security' },
  { label: 'Full Stack', value: 'fullstack' },
  { label: 'Frontend', value: 'frontend' },
]

const items = ref([
  {
    id: 1,
    title: 'ITC Bank Security Lab',
    description: 'Hands-on penetration testing on a banking web application in a controlled lab setting. Identified and exploited SQLi, XSS, and IDOR vulnerabilities.',
    image: itcBankImg,
    category: 'security',
    link: '#',
  },
  {
    id: 2,
    title: 'OWASP Juice Shop Challenges',
    description: 'Completed 20+ challenges covering the OWASP Top 10 including SQL Injection, XSS, Broken Authentication, and IDOR using Burp Suite.',
    image: juiceShopImg,
    category: 'security',
    link: '#',
  },
  {
    id: 3,
    title: 'Comic Store',
    description: 'E-commerce frontend web application built with Vue.js, featuring product browsing, shopping cart, and a responsive user interface.',
    image: comicStoreImg,
    category: 'frontend',
    link: '#',
  },
  {
    id: 4,
    title: 'Portfolio Website',
    description: 'Built this responsive portfolio using Vue.js frontend with NestJS backend. Features scroll animations, typing effect, and contact API.',
    image: portfolioImg,
    category: 'fullstack',
    link: '#',
  },
  {
    id: 5,
    title: 'Nearme Social',
    description: 'A social media platform built with Vue.js and NestJS that lets you connect with people near you. Share posts, interact with your community, and discover new connections in your area.',
    image: nearmeSocialImg,
    category: 'fullstack',
    link: '#',
  },
])

const filteredItems = computed(() => {
  if (activeFilter.value === 'all') return items.value
  return items.value.filter((item) => item.category === activeFilter.value)
})

function observePortfolioItems() {
  portfolioRefs.value.forEach((el) => {
    observe(el)
  })
}

onMounted(() => {
  observe(headerRef.value)
  observe(filtersRef.value)
  observePortfolioItems()
})

watch(filteredItems, () => {
  nextTick(() => {
    observePortfolioItems()
  })
})
</script>

<style scoped>
.portfolio-filters {
  display: flex;
  gap: var(--space-2);
  margin-bottom: var(--space-8);
  flex-wrap: wrap;
}

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-6);
}

.portfolio-item {
  background: var(--color-surface-light);
  border: 1px solid var(--color-border);
  overflow: hidden;
  transition: all 0.3s ease;
}

.portfolio-item:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-raised);
  transform: translateY(-4px);
}

.portfolio-image {
  position: relative;
  overflow: hidden;
  aspect-ratio: 3/2;
}

.portfolio-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease;
}

.portfolio-item:hover .portfolio-image img {
  transform: scale(1.08);
}

.portfolio-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(5, 13, 24, 0.85) 0%, rgba(5, 13, 24, 0.4) 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.portfolio-item:hover .portfolio-overlay {
  opacity: 1;
}

.portfolio-overlay-content {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  align-items: center;
  transform: translateY(10px);
  transition: transform 0.3s ease;
}

.portfolio-item:hover .portfolio-overlay-content {
  transform: translateY(0);
}

.portfolio-info {
  padding: var(--space-5) var(--space-6);
}

.portfolio-meta {
  margin-bottom: var(--space-2);
}

.portfolio-title {
  font-family: var(--font-primary);
  font-size: 18px;
  font-weight: 600;
  color: var(--color-text-primary);
  margin: var(--space-2) 0 var(--space-2);
}

.portfolio-description {
  font-family: var(--font-secondary);
  font-size: 14px;
  color: var(--color-text-secondary);
  line-height: 1.5;
}

@media (max-width: 992px) {
  .portfolio-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 576px) {
  .portfolio-grid {
    grid-template-columns: 1fr;
  }
}
</style>
