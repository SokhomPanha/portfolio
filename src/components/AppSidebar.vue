<template>
  <aside class="sidebar" :class="{ 'sidebar--open': isOpen }">
    <div class="sidebar-header">
      <div class="sidebar-avatar">
        <img :src="avatar" alt="Sokhom Panha" class="sidebar-avatar-img" />
      </div>
      <h2 class="sidebar-name">Sokhom Panha</h2>
      <p class="sidebar-title">Cybersecurity Student</p>
    </div>
    <nav class="sidebar-nav">
      <a
        v-for="link in navLinks"
        :key="link.href"
        :href="link.href"
        :target="link.external ? '_blank' : undefined"
        :class="['sidebar-link', { 'sidebar-link--active': !link.external && activeSection === link.label.toLowerCase() }]"
        @click="isOpen = false"
      >
        <span class="sidebar-icon" v-html="link.icon"></span>
        <span>{{ link.label }}</span>
      </a>
    </nav>
    <a href="/cv.html" target="_blank" class="sidebar-cv-btn">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm-1 7V3.5L18.5 9H13zM6 20V4h5v7h7v9H6z"/></svg>
      View CV
    </a>
    <div class="sidebar-social">
      <a href="https://github.com/SokhomPanha" target="_blank" rel="noopener" class="sidebar-social-link" aria-label="GitHub">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="#333333"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
      </a>
      <a href="https://linkedin.com/in/panha-sokhom-034082415" target="_blank" rel="noopener" class="sidebar-social-link" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="#0077B5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
      </a>
    </div>
    <button class="sidebar-toggle" @click="isOpen = !isOpen" aria-label="Toggle navigation">
      <span v-if="!isOpen">&#9776;</span>
      <span v-else>&#10005;</span>
    </button>
  </aside>
  <div v-if="isOpen" class="sidebar-overlay" @click="isOpen = false"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import avatar from '../assets/myphoto.jpg'

const isOpen = ref(false)
const activeSection = ref('home')

const navLinks = [
  { href: '#hero', label: 'Home', icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>' },
  { href: '#about', label: 'About', icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>' },
  { href: '#skills', label: 'Skills', icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg>' },
  { href: '#experience', label: 'Experience', icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/></svg>' },
  { href: '#portfolio', label: 'Portfolio', icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-7 2h2.5v12H13V6zm-2 12H8.5V6H11v12zM4 6h2.5v12H4V6zm16 12h-2.5V6H20v12z"/></svg>' },
  { href: '#testimonials', label: 'Testimonials', icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>' },
  { href: '#contact', label: 'Contact', icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>' },
]

function handleScroll() {
  const sections = navLinks.filter((l) => l.href.startsWith('#')).map((l) => l.href.slice(1))
  for (const id of sections.reverse()) {
    const el = document.getElementById(id)
    if (el) {
      const rect = el.getBoundingClientRect()
      if (rect.top <= 200) {
        activeSection.value = id
        break
      }
    }
  }
}

onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style scoped>
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: var(--sidebar-width);
  height: 100vh;
  background: var(--color-primary-dark);
  color: var(--color-text-light);
  display: flex;
  flex-direction: column;
  z-index: 1000;
  transition: transform 0.3s ease;
}

.sidebar-header {
  padding: var(--space-7) var(--space-5) var(--space-5);
  text-align: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.sidebar-avatar {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-circle);
  overflow: hidden;
  margin: 0 auto var(--space-3);
  border: 3px solid rgba(20, 157, 221, 0.3);
  transition: border-color 0.3s ease;
}

.sidebar-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.sidebar-avatar:hover {
  border-color: var(--color-primary);
}

.sidebar-name {
  font-family: var(--font-primary);
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-light);
  margin-bottom: var(--space-1);
}

.sidebar-title {
  font-family: var(--font-secondary);
  font-size: 13px;
  color: var(--color-text-secondary);
}

.sidebar-nav {
  flex: 1;
  padding: var(--space-3) 0;
  overflow-y: auto;
}

.sidebar-link {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  color: var(--color-text-light);
  font-family: var(--font-secondary);
  font-size: 15px;
  font-weight: 400;
  padding: 11px var(--space-5);
  text-decoration: none;
  transition: all 0.25s ease;
  border-left: 3px solid transparent;
}

.sidebar-link:hover {
  background: rgba(20, 157, 221, 0.1);
  color: var(--color-primary);
  padding-left: var(--space-6);
}

.sidebar-link--active {
  background: rgba(20, 157, 221, 0.15);
  color: var(--color-primary);
  border-left-color: var(--color-primary);
}

.sidebar-icon {
  display: flex;
  align-items: center;
  width: 18px;
  height: 18px;
}

.sidebar-social {
  display: flex;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-4) var(--space-5);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.sidebar-social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: var(--radius-circle);
  background: var(--color-text-light);
  color: #000000;
  transition: all 0.2s ease;
}

.sidebar-social-link:hover {
  background: var(--color-primary);
  color: var(--color-text-light);
  transform: translateY(-2px);
}

.sidebar-cv-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin: 0 20px 16px;
  padding: 11px 16px;
  background: var(--color-primary);
  color: var(--color-text-light);
  font-family: var(--font-secondary);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.sidebar-cv-btn:hover {
  background: #1177a8;
  transform: translateY(-1px);
}

.sidebar-toggle {
  display: none;
  position: fixed;
  top: var(--space-4);
  right: var(--space-4);
  background: var(--color-primary);
  color: var(--color-text-light);
  padding: 10px 15px;
  border-radius: var(--radius-sm);
  border: none;
  font-size: 18px;
  cursor: pointer;
  z-index: 1001;
  min-width: 44px;
  min-height: 44px;
  box-shadow: var(--shadow-raised);
}

.sidebar-overlay {
  display: none;
}

@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
  }

  .sidebar--open {
    transform: translateX(0);
  }

  .sidebar-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .sidebar-overlay {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999;
  }
}
</style>
