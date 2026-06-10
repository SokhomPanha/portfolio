import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollReveal(threshold = 0.15) {
  const elements = ref(new Map())

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold }
  )

  function observe(el) {
    if (!el) return
    el.classList.add('reveal')
    observer.observe(el)
  }

  onUnmounted(() => observer.disconnect())

  return { observe }
}

export function useTypingEffect(texts, typeSpeed = 80, deleteSpeed = 40, pauseTime = 2000) {
  const displayText = ref('')
  const isTyping = ref(true)

  let textIndex = 0
  let charIndex = 0
  let isDeleting = false

  function type() {
    const currentText = texts[textIndex]

    if (!isDeleting) {
      displayText.value = currentText.substring(0, charIndex + 1)
      charIndex++

      if (charIndex === currentText.length) {
        isDeleting = true
        setTimeout(type, pauseTime)
        return
      }
      setTimeout(type, typeSpeed)
    } else {
      displayText.value = currentText.substring(0, charIndex - 1)
      charIndex--

      if (charIndex === 0) {
        isDeleting = false
        textIndex = (textIndex + 1) % texts.length
        setTimeout(type, typeSpeed / 2)
        return
      }
      setTimeout(type, deleteSpeed)
    }
  }

  onMounted(() => setTimeout(type, 500))

  return { displayText, isTyping }
}
