<template>
  <section id="experience" class="section experience">
    <div class="container">
      <div class="section-header reveal" ref="headerRef">
        <h2 class="section-title">Work Experience</h2>
        <div class="section-underline"></div>
        <p class="section-subtitle">My academic journey, lab experience, and professional development.</p>
      </div>

      <div class="timeline">
        <div
          v-for="(item, i) in experiences"
          :key="i"
          class="timeline-item reveal"
          :ref="(el) => setTimelineRef(el, i)"
          :class="[i % 2 === 0 ? 'timeline-item--left' : 'timeline-item--right']"
        >
          <div class="timeline-marker">
            <div class="timeline-dot"></div>
          </div>
          <div class="timeline-content card card-feature">
            <div class="timeline-period">
              <span class="badge">{{ item.period }}</span>
            </div>
            <h3 class="timeline-title">{{ item.role }}</h3>
            <p class="timeline-company">{{ item.company }}</p>
            <p class="timeline-description">{{ item.description }}</p>
            <div class="timeline-tags">
              <span v-for="tag in item.tags" :key="tag" class="badge badge-outline">{{ tag }}</span>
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
const timelineRefs = ref([])

function setTimelineRef(el, i) {
  if (el) timelineRefs.value[i] = el
}

const experiences = [
  {
    period: '2023 - Present',
    role: 'Cybersecurity Student (Year 4 of 5)',
    company: 'Institute of Technology of Cambodia (ITC)',
    description: 'Specializing in Cybersecurity within the Computer Science program. Studying network security, ethical hacking, cryptography, and secure software development. Maintaining strong academic performance while pursuing hands-on security labs.',
    tags: ['Network Security', 'Ethical Hacking', 'Cryptography', 'Web Security'],
  },
  {
    period: '2025',
    role: 'ITC Bank Security Lab',
    company: 'Institute of Technology of Cambodia',
    description: 'Conducted simulated attacks on a banking web application in a controlled lab setting. Practiced identifying and exploiting common web vulnerabilities including SQLi, XSS, and IDOR. Documented findings and proposed remediation strategies.',
    tags: ['Burp Suite', 'SQL Injection', 'XSS', 'Penetration Testing'],
  },
  {
    period: '2025',
    role: 'OWASP Juice Shop Challenges',
    company: 'Self-Paced Lab',
    description: 'Completed OWASP Juice Shop challenges covering the OWASP Top 10 vulnerabilities. Practiced SQL Injection, Cross-Site Scripting (XSS), Broken Authentication, and Insecure Direct Object References (IDOR). Used Burp Suite to intercept and manipulate HTTP requests.',
    tags: ['OWASP Top 10', 'XSS', 'SQLi', 'Burp Suite'],
  },
  {
    period: '2024',
    role: 'IEAP English Program',
    company: 'Pannasastra University of Cambodia',
    description: 'Completed the Intensive English for Academic Purposes (IEAP) program, achieving Professional Working Proficiency in English. Developed technical communication skills essential for cybersecurity documentation and collaboration.',
    tags: ['English', 'Technical Writing', 'Communication'],
  },
]

onMounted(() => {
  observe(headerRef.value)
  timelineRefs.value.forEach((el) => {
    if (el) observe(el)
  })
})
</script>

<style scoped>
.experience {
  background: var(--color-surface-light);
}

.timeline {
  position: relative;
  max-width: 900px;
  margin: 0 auto;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--color-border);
  transform: translateX(-50%);
}

.timeline-item {
  position: relative;
  display: flex;
  align-items: flex-start;
  margin-bottom: var(--space-8);
}

.timeline-item--left {
  padding-right: calc(50% + var(--space-6));
}

.timeline-item--right {
  padding-left: calc(50% + var(--space-6));
  flex-direction: row-reverse;
}

.timeline-marker {
  position: absolute;
  left: 50%;
  top: 24px;
  transform: translateX(-50%);
  z-index: 1;
}

.timeline-dot {
  width: 16px;
  height: 16px;
  border-radius: var(--radius-circle);
  background: var(--color-primary);
  border: 3px solid var(--color-surface-light);
  box-shadow: 0 0 0 2px var(--color-primary);
}

.timeline-content {
  flex: 1;
}

.timeline-period {
  margin-bottom: var(--space-2);
}

.timeline-title {
  font-family: var(--font-primary);
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-primary);
  margin-bottom: var(--space-1);
}

.timeline-company {
  font-family: var(--font-secondary);
  font-size: 14px;
  color: var(--color-primary);
  font-weight: 500;
  margin-bottom: var(--space-3);
}

.timeline-description {
  font-family: var(--font-secondary);
  font-size: 14px;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: var(--space-3);
}

.timeline-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

@media (max-width: 768px) {
  .timeline::before {
    left: 20px;
  }

  .timeline-item--left,
  .timeline-item--right {
    padding: 0 0 0 var(--space-10);
    flex-direction: row;
  }

  .timeline-marker {
    left: 20px;
  }
}
</style>
