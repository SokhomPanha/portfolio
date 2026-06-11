<template>
  <section id="hero" class="hero">
    <div class="hero-bg">
      <div v-for="n in 20" :key="n" class="particle" :style="particleStyle(n)"></div>
    </div>
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <p class="hero-greeting" ref="greetingRef">Welcome to my portfolio</p>
      <h1 class="hero-title">
        Hi, I'm <span class="hero-name">Sokhom Panha</span>
      </h1>
      <div class="hero-role-wrapper">
        <span class="hero-role-label">I'm a </span>
        <span class="hero-role">{{ displayText }}</span>
        <span class="hero-cursor" :class="{ 'hero-cursor--blink': !isTyping }">|</span>
      </div>
      <p class="hero-subtitle">Passionate about ethical hacking, web application security, and identifying vulnerabilities to help strengthen defenses</p>
      <div class="hero-actions">
        <a href="#portfolio" class="btn btn-primary">View My Work</a>
        <a href="/cv.html" target="_blank" class="btn btn-secondary">Download CV</a>
      </div>
      <div class="hero-scroll">
        <div class="hero-scroll-inner">
          <span class="hero-scroll-text">Scroll Down</span>
          <span class="hero-scroll-arrow"></span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useTypingEffect, useScrollReveal } from '../composables/useScrollReveal.js'

const roles = ['Cybersecurity Student', 'Penetration Testing Intern', 'Ethical Hacker', 'Web Security Analyst']
const { displayText, isTyping } = useTypingEffect(roles, 100, 50, 2000)
const { observe } = useScrollReveal()

const greetingRef = ref(null)

onMounted(() => {
  observe(greetingRef.value)
})

function particleStyle(n) {
  const size = Math.random() * 4 + 2
  return {
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    width: `${size}px`,
    height: `${size}px`,
    animationDelay: `${Math.random() * 5}s`,
    animationDuration: `${3 + Math.random() * 4}s`,
  }
}
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--color-primary-dark) 0%, #0a1a2f 50%, #1a2a3f 100%);
  overflow: hidden;
  padding: var(--space-6);
}

.hero-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.particle {
  position: absolute;
  border-radius: var(--radius-circle);
  background: rgba(20, 157, 221, 0.3);
  animation: float 4s ease-in-out infinite;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 20% 50%, rgba(20, 157, 221, 0.1) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 20%, rgba(13, 202, 240, 0.06) 0%, transparent 50%),
    radial-gradient(ellipse at 50% 80%, rgba(13, 110, 253, 0.06) 0%, transparent 50%);
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: 860px;
  padding: var(--space-10) var(--space-6);
  padding-bottom: calc(var(--space-10) + 60px);
}

.hero-greeting {
  font-family: var(--font-tertiary);
  font-size: 16px;
  color: var(--color-primary);
  margin-bottom: var(--space-5);
  letter-spacing: 4px;
  text-transform: uppercase;
}

.hero-title {
  font-family: var(--font-primary);
  font-size: 60px;
  font-weight: 700;
  color: var(--color-text-light);
  line-height: 1.15;
  margin-bottom: var(--space-5);
}

.hero-name {
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero-role-wrapper {
  font-family: var(--font-primary);
  font-size: 26px;
  color: var(--color-text-light);
  margin-bottom: var(--space-7);
  min-height: 40px;
}

.hero-role-label {
  font-weight: 300;
}

.hero-role {
  font-weight: 600;
  color: var(--color-secondary);
}

.hero-cursor {
  font-weight: 300;
  color: var(--color-primary);
  margin-left: 3px;
  font-size: 28px;
}

.hero-cursor--blink {
  animation: pulse 0.8s step-end infinite;
}

.hero-subtitle {
  font-family: var(--font-secondary);
  font-size: 18px;
  color: var(--color-text-secondary);
  line-height: 1.7;
  margin-bottom: var(--space-9);
  max-width: 640px;
  margin-left: auto;
  margin-right: auto;
  letter-spacing: 0.3px;
}

.hero-actions {
  display: flex;
  gap: var(--space-5);
  justify-content: center;
  flex-wrap: wrap;
}

.hero-scroll {
  position: absolute;
  bottom: var(--space-9);
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
}

.hero-scroll-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  animation: float 2s ease-in-out infinite;
}

.hero-scroll-text {
  font-family: var(--font-secondary);
  font-size: 12px;
  color: var(--color-text-secondary);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.hero-scroll-arrow {
  width: 20px;
  height: 20px;
  border-right: 2px solid var(--color-primary);
  border-bottom: 2px solid var(--color-primary);
  transform: rotate(45deg);
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 36px;
  }

  .hero-role-wrapper {
    font-size: 18px;
  }

  .hero-subtitle {
    font-size: 16px;
  }

  .hero-actions {
    flex-direction: column;
    align-items: center;
  }

  .hero-actions .btn {
    width: 100%;
    max-width: 280px;
  }
}

@media (max-width: 576px) {
  .hero-title {
    font-size: 28px;
  }

  .hero-role-wrapper {
    font-size: 16px;
  }
}
</style>
