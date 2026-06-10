<template>
  <section id="contact" class="section contact">
    <div class="container">
      <div class="section-header reveal" ref="headerRef">
        <h2 class="section-title">Get In Touch</h2>
        <div class="section-underline"></div>
        <p class="section-subtitle">Looking for a penetration testing intern starting July 1, 2026. Let's connect!</p>
      </div>

      <div class="contact-grid">
        <div class="contact-info reveal" ref="infoRef">
          <div class="contact-info-item">
            <div class="contact-icon">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="var(--color-primary)"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
            </div>
            <div>
              <h4 class="contact-info-title">Email</h4>
              <p class="contact-info-text">sokhompanha70@gmail.com</p>
            </div>
          </div>
          <div class="contact-info-item">
            <div class="contact-icon">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="var(--color-primary)"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
            </div>
            <div>
              <h4 class="contact-info-title">Location</h4>
              <p class="contact-info-text">Street 596, Phnom Penh, Cambodia</p>
            </div>
          </div>
          <div class="contact-info-item">
            <div class="contact-icon">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="var(--color-primary)"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
            </div>
            <div>
              <h4 class="contact-info-title">Phone</h4>
              <p class="contact-info-text">093 596 906</p>
            </div>
          </div>
          <div class="contact-info-item">
            <div class="contact-icon">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="var(--color-primary)"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm7 13H5v-.23c0-.62.28-1.2.76-1.58C7.47 15.82 9.64 15 12 15s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V19z"/></svg>
            </div>
            <div>
              <h4 class="contact-info-title">Social</h4>
              <div class="contact-social">
                <a href="https://github.com/SokhomPanha" target="_blank" rel="noopener" class="btn-social" aria-label="GitHub">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="#333333"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
                <a href="https://linkedin.com/in/panha-sokhom-034082415" target="_blank" rel="noopener" class="btn-social" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="#0077B5"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="https://github.com/SokhomPanha" target="_blank" rel="noopener" class="btn-social" aria-label="Twitter">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="#1DA1F2"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <form class="contact-form reveal reveal-delay-1" ref="formRef" @submit.prevent="handleSubmit">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="name">
                Your Name <span class="required">*</span>
              </label>
              <input
                id="name"
                v-model="form.name"
                type="text"
                class="form-input"
                :class="{ 'form-error': errors.name }"
                placeholder="Enter your name"
                @input="errors.name = ''"
              />
              <p v-if="errors.name" class="form-error-msg">{{ errors.name }}</p>
            </div>
            <div class="form-group">
              <label class="form-label" for="email">
                Your Email <span class="required">*</span>
              </label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                class="form-input"
                :class="{ 'form-error': errors.email }"
                placeholder="Enter your email"
                @input="errors.email = ''"
              />
              <p v-if="errors.email" class="form-error-msg">{{ errors.email }}</p>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="subject">
              Subject <span class="required">*</span>
            </label>
            <input
              id="subject"
              v-model="form.subject"
              type="text"
              class="form-input"
              :class="{ 'form-error': errors.subject }"
              placeholder="Enter subject"
              @input="errors.subject = ''"
            />
            <p v-if="errors.subject" class="form-error-msg">{{ errors.subject }}</p>
          </div>
          <div class="form-group">
            <label class="form-label" for="message">
              Message <span class="required">*</span>
            </label>
            <textarea
              id="message"
              v-model="form.message"
              class="form-textarea"
              :class="{ 'form-error': errors.message }"
              placeholder="Write your message here..."
              @input="errors.message = ''"
            ></textarea>
            <p v-if="errors.message" class="form-error-msg">{{ errors.message }}</p>
          </div>
          <button type="submit" class="btn btn-primary" :disabled="submitting">
            <span v-if="submitting" class="btn-spinner"></span>
            <span v-else>Send Message</span>
          </button>
          <p v-if="success" class="contact-success">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
            Message sent successfully! I'll get back to you soon.
          </p>
          <p v-if="error" class="contact-error">{{ error }}</p>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref, onMounted } from 'vue'
import { useScrollReveal } from '../composables/useScrollReveal.js'

const { observe } = useScrollReveal()
const headerRef = ref(null)
const infoRef = ref(null)
const formRef = ref(null)

const form = reactive({ name: '', email: '', subject: '', message: '' })
const errors = reactive({ name: '', email: '', subject: '', message: '' })
const submitting = ref(false)
const success = ref(false)
const error = ref('')

function validate() {
  let valid = true
  if (!form.name.trim()) { errors.name = 'Name is required'; valid = false }
  if (!form.email.trim()) { errors.email = 'Email is required'; valid = false }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { errors.email = 'Invalid email format'; valid = false }
  if (!form.subject.trim()) { errors.subject = 'Subject is required'; valid = false }
  if (!form.message.trim()) { errors.message = 'Message is required'; valid = false }
  return valid
}

function handleSubmit() {
  if (!validate()) return
  submitting.value = true
  success.value = false
  error.value = ''

  setTimeout(() => {
    const mailto = `mailto:sokhompanha70@gmail.com?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
    window.open(mailto)
    success.value = true
    form.name = ''; form.email = ''; form.subject = ''; form.message = ''
    submitting.value = false
    setTimeout(() => { success.value = false }, 5000)
  }, 500)
}

onMounted(() => {
  observe(headerRef.value)
  observe(infoRef.value)
  observe(formRef.value)
})
</script>

<style scoped>
.contact {
  background: var(--color-surface-subtle);
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: var(--space-8);
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
}

.contact-info-item {
  display: flex;
  gap: var(--space-4);
  align-items: flex-start;
}

.contact-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-circle);
  background: var(--color-surface-subtle-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.contact-info-title {
  font-family: var(--font-primary);
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-primary);
  margin-bottom: var(--space-1);
}

.contact-info-text {
  font-family: var(--font-secondary);
  font-size: 14px;
  color: var(--color-text-secondary);
}

.contact-social {
  display: flex;
  gap: var(--space-2);
  margin-top: var(--space-2);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: var(--space-5);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-5);
}

.form-group {
  display: flex;
  flex-direction: column;
}

.btn-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: white;
  border-radius: var(--radius-circle);
  animation: spin-slow 0.6s linear infinite;
}

.contact-success {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-family: var(--font-secondary);
  font-size: 14px;
  color: var(--color-success);
  background: rgba(25, 135, 84, 0.08);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-sm);
}

.contact-error {
  font-family: var(--font-secondary);
  font-size: 14px;
  color: var(--color-danger);
  background: rgba(220, 53, 69, 0.08);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-sm);
}

@media (max-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }

  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>
