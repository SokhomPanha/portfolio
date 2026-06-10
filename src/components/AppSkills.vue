<template>
  <section id="skills" class="section skills">
    <div class="container">
      <div class="section-header reveal" ref="headerRef">
        <h2 class="section-title">Skills &amp; Expertise</h2>
        <div class="section-underline"></div>
        <p class="section-subtitle">Cybersecurity and development skills I've developed through coursework and hands-on labs.</p>
      </div>

      <div class="skills-grid">
        <div v-for="(group, gi) in skillGroups" :key="group.category" class="card card-feature reveal" :ref="(el) => setSkillRef(el, gi)">
          <h3 class="skills-category">
            <span class="skills-category-icon" v-html="group.icon"></span>
            {{ group.category }}
          </h3>
          <div class="skills-list">
            <div v-for="skill in group.items" :key="skill.name" class="skill-item">
              <div class="skill-header">
                <span class="skill-name">{{ skill.name }}</span>
                <span class="skill-percent">{{ skill.percent }}%</span>
              </div>
              <div class="skill-bar">
                <div
                  class="skill-bar-fill"
                  :style="{ width: skill.percent + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal.js'

const { observe } = useScrollReveal()
const headerRef = ref(null)
const skillRefs = ref([])

function setSkillRef(el, index) {
  if (el) skillRefs.value[index] = el
}

const skillGroups = [
  {
    category: 'Cybersecurity',
    icon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg>',
    items: [
      { name: 'Burp Suite', percent: 85 },
      { name: 'OWASP Top 10', percent: 88 },
      { name: 'Kali Linux', percent: 82 },
      { name: 'Web Pentesting', percent: 80 },
      { name: 'Network Security', percent: 72 },
    ],
  },
  {
    category: 'Development',
    icon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/></svg>',
    items: [
      { name: 'Vue.js', percent: 78 },
      { name: 'JavaScript', percent: 80 },
      { name: 'NestJS', percent: 72 },
      { name: 'HTML5 / CSS3', percent: 82 },
    ],
  },
  {
    category: 'Tools & Platforms',
    icon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>',
    items: [
      { name: 'Wireshark', percent: 70 },
      { name: 'Nmap', percent: 75 },
      { name: 'Metasploit', percent: 68 },
      { name: 'Docker', percent: 65 },
      { name: 'Git', percent: 80 },
    ],
  },
  {
    category: 'Languages',
    icon: '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95a15.65 15.65 0 00-1.38-3.56A8.03 8.03 0 0118.92 8zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.987 7.987 0 015.08 16zm2.95-8H5.08a7.987 7.987 0 014.33-3.56A15.65 15.65 0 008.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 01-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/></svg>',
    items: [
      { name: 'Khmer', percent: 100 },
      { name: 'English', percent: 75 },
    ],
  },
]

onMounted(() => {
  observe(headerRef.value)
  skillRefs.value.forEach((el) => {
    if (el) observe(el)
  })
})
</script>

<style scoped>
.skills {
  background: var(--color-surface-subtle);
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-6);
}

.skills-category {
  font-family: var(--font-primary);
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-primary);
  margin-bottom: var(--space-5);
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.skills-category-icon {
  color: var(--color-primary);
  display: flex;
}

.skills-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.skill-item {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.skill-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.skill-name {
  font-family: var(--font-secondary);
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-primary);
}

.skill-percent {
  font-family: var(--font-secondary);
  font-size: 12px;
  color: var(--color-text-secondary);
}

.skill-bar {
  width: 100%;
  height: 8px;
  background: var(--color-border);
  border-radius: var(--radius-pill);
  overflow: hidden;
}

.skill-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary), var(--color-secondary));
  border-radius: var(--radius-pill);
  transition: width 1s ease;
}

@media (max-width: 768px) {
  .skills-grid {
    grid-template-columns: 1fr;
  }
}
</style>
