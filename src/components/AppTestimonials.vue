<template>
  <section id="testimonials" class="section testimonials">
    <div class="container">
      <div class="section-header reveal" ref="headerRef">
        <h2 class="section-title">What People Say</h2>
        <div class="section-underline"></div>
        <p class="section-subtitle">Feedback from professors, supervisors, and colleagues.</p>
      </div>

      <div class="testimonials-grid">
        <div
          v-for="(item, i) in testimonials"
          :key="i"
          class="card reveal"
          :ref="(el) => setTestimonialRef(el, i)"
          :class="'reveal-delay-' + (i % 3)"
        >
          <div class="testimonial-stars">
            <span v-for="n in 5" :key="n" class="star" :class="{ 'star--filled': n <= item.rating }">★</span>
          </div>
          <p class="testimonial-text">"{{ item.text }}"</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar">
              <span>{{ item.initials }}</span>
            </div>
            <div>
              <p class="testimonial-name">{{ item.name }}</p>
              <p class="testimonial-role">{{ item.role }}</p>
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
const testimonialRefs = ref([])

function setTestimonialRef(el, i) {
  if (el) testimonialRefs.value[i] = el
}

const testimonials = [
  {
    text: 'Sokhom is a dedicated and curious cybersecurity student with a strong grasp of web application security concepts. His hands-on approach to learning and attention to detail set him apart from his peers.',
    name: 'Dr. Sopheap Khun',
    role: 'Professor, ITC Cybersecurity Dept.',
    rating: 5,
    initials: 'SK',
  },
  {
    text: 'Working with Sokhom on the ITC Bank Lab was impressive. He systematically identified vulnerabilities and documented them with clear remediation steps. He has real potential in penetration testing.',
    name: 'Vannak Chea',
    role: 'Lab Supervisor, ITC',
    rating: 5,
    initials: 'VC',
  },
  {
    text: 'I have seen Sokhom\'s growth in cybersecurity over the past year. He consistently goes beyond the curriculum, tackling advanced OWASP challenges and staying updated with the latest security research.',
    name: 'Dara Sen',
    role: 'Senior, ITC Cybersecurity',
    rating: 5,
    initials: 'DS',
  },
]

onMounted(() => {
  observe(headerRef.value)
  testimonialRefs.value.forEach((el) => {
    if (el) observe(el)
  })
})
</script>

<style scoped>
.testimonials {
  background: var(--color-surface-subtle);
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-6);
}

.testimonial-stars {
  margin-bottom: var(--space-3);
}

.star {
  color: var(--color-border);
  font-size: 18px;
  margin-right: 2px;
}

.star--filled {
  color: #FFC107;
}

.testimonial-text {
  font-family: var(--font-secondary);
  font-size: 14px;
  color: var(--color-text-primary);
  line-height: 1.7;
  font-style: italic;
  margin-bottom: var(--space-5);
}

.testimonial-author {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding-top: var(--space-4);
  border-top: 1px solid var(--color-border);
}

.testimonial-avatar {
  width: 44px;
  height: 44px;
  border-radius: var(--radius-circle);
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-primary);
  font-size: 14px;
  font-weight: 700;
  color: var(--color-text-light);
  flex-shrink: 0;
}

.testimonial-name {
  font-family: var(--font-primary);
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text-primary);
}

.testimonial-role {
  font-family: var(--font-secondary);
  font-size: 12px;
  color: var(--color-text-secondary);
}

@media (max-width: 992px) {
  .testimonials-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 576px) {
  .testimonials-grid {
    grid-template-columns: 1fr;
  }
}
</style>
