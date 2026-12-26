<template>
  <section id="about" class="section about">
    <div class="container">
      <div class="section-header reveal" ref="headerRef">
        <h2 class="section-title">About Me</h2>
        <div class="section-underline"></div>
        <p class="section-subtitle">fifth-year Cybersecurity student at ITC, passionate about ethical hacking and web security.</p>
      </div>

      <div class="about-grid">
        <div class="about-image-wrapper reveal" ref="imageRef">
          <div class="about-image">
            <div class="about-image-placeholder">
              <img :src="avatar" alt="Sokhom Panha" class="about-img" />
            </div>
          </div>
        </div>

        <div class="about-content reveal reveal-delay-1" ref="contentRef">
          <h3 class="about-heading">Cybersecurity Student &amp; Aspiring Penetration Tester</h3>
          <p class="about-text">
            I'm Sokhom Panha, a fifth-year Computer Science student specializing in Cybersecurity
            in the GIC department at the Institute of Technology of Cambodia (ITC). I'm passionate about ethical hacking,
            web application security, and understanding how systems can be exploited — so they can be better defended.
          </p>
          <p class="about-text">
            I've built hands-on experience through the ITC Bank security lab and OWASP Juice Shop challenges,
            using tools like Burp Suite and Kali Linux to practice real-world attack techniques in a controlled environment.
          </p>
          <p class="about-text">
            I also develop full-stack web applications using Vue.js and NestJS, which gives me a developer's perspective
            when approaching penetration testing. I'm currently seeking a Penetration Testing internship starting July 1, 2026.
          </p>

          <div class="about-stats">
            <div class="about-stat">
              <span class="about-stat-number">5th</span>
              <span class="about-stat-label">Year (of 5)</span>
            </div>
            <div class="about-stat">
              <span class="about-stat-number">2</span>
              <span class="about-stat-label">Labs Completed</span>
            </div>
            <div class="about-stat">
              <span class="about-stat-number">2</span>
              <span class="about-stat-label">Tools Mastered</span>
            </div>
          </div>

          <div class="about-info">
            <div class="about-info-item">
              <span class="about-info-label">Name:</span>
              <span class="about-info-value">Sokhom Panha</span>
            </div>
            <div class="about-info-item">
              <span class="about-info-label">Email:</span>
              <span class="about-info-value">sokhompanha70@gmail.com</span>
            </div>
            <div class="about-info-item">
              <span class="about-info-label">Phone:</span>
              <span class="about-info-value">093 596 906</span>
            </div>
            <div class="about-info-item">
              <span class="about-info-label">Location:</span>
              <span class="about-info-value">Street 596, Phnom Penh</span>
            </div>
          </div>

          <a href="#contact" class="btn btn-primary">Contact Me</a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal.js'
import avatar from '../assets/myphoto.jpg'

const { observe } = useScrollReveal()
const headerRef = ref(null)
const imageRef = ref(null)
const contentRef = ref(null)

onMounted(() => {
  observe(headerRef.value)
  observe(imageRef.value)
  observe(contentRef.value)
})
</script>

<style scoped>
.about {
  background: var(--color-surface-light);
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 1.5fr;
  gap: var(--space-9);
  align-items: start;
}

.about-image-wrapper {
  display: flex;
  justify-content: center;
}

.about-image {
  width: 100%;
  max-width: 360px;
}

.about-image-placeholder {
  aspect-ratio: 1;
  border-radius: var(--radius-sm);
  overflow: hidden;
  border: 1px solid var(--color-border);
}

.about-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.about-content {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.about-heading {
  font-family: var(--font-primary);
  font-size: 26px;
  font-weight: 700;
  color: var(--color-text-primary);
  line-height: 1.3;
}

.about-text {
  font-family: var(--font-secondary);
  font-size: 16px;
  color: var(--color-text-primary);
  line-height: 1.6;
}

.about-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-4);
  margin: var(--space-4) 0;
}

.about-stat {
  text-align: center;
  padding: var(--space-4);
  background: var(--color-surface-subtle-blue);
  border-radius: var(--radius-sm);
  transition: transform 0.3s ease;
}

.about-stat:hover {
  transform: translateY(-4px);
}

.about-stat-number {
  display: block;
  font-family: var(--font-primary);
  font-size: 28px;
  font-weight: 700;
  color: var(--color-primary);
  line-height: 1.2;
}

.about-stat-label {
  display: block;
  font-family: var(--font-secondary);
  font-size: 12px;
  color: var(--color-text-secondary);
  margin-top: var(--space-1);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.about-info {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-3);
  margin: var(--space-4) 0;
}

.about-info-item {
  display: flex;
  gap: var(--space-2);
}

.about-info-label {
  font-family: var(--font-primary);
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-primary);
  min-width: 90px;
}

.about-info-value {
  font-family: var(--font-secondary);
  font-size: 14px;
  color: var(--color-text-secondary);
}

.about-available {
  color: var(--color-success);
}

@media (max-width: 992px) {
  .about-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .about-grid {
    grid-template-columns: 1fr;
    gap: var(--space-8);
  }

  .about-image {
    max-width: 280px;
  }

  .about-info {
    grid-template-columns: 1fr;
  }
}
</style>
