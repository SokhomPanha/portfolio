<script setup>
import comic from './assets/ComicStore.png'
import portfolio from './assets/Portfolio.png'
import nearMe from './assets/Nearme_Social.png'
import bank from './assets/ITC-bank.png'
import juice from './assets/JuiceShop.png'

const duties = [
  'Configured enterprise network devices.',
  'Built and simulated virtual network topologies using EVE-NG.',
  'Managed FortiGate firewall security policies.',
  'Planned wireless access point placement using Huawei O3.',
]
const skills = [
  ['Networking', 'FortiGate, MikroTik Hotspot, EVE-NG, wireless planning with Huawei O3'],
  ['Security Testing', 'Burp Suite, Wireshark, Nmap, Kali Linux'],
  ['Development', 'Vue.js, NestJS, REST APIs, OpenAPI, regression testing'],
]
const credentials = [
  { event: 'Cambodia National Cybersecurity Competition 2026', title: 'Certificate of Participation', date: '16 August 2026', detail: 'Participated with Team SABER in Phnom Penh.', file: 'national-competition' },
  { event: 'Cyber Arena 2026', title: 'Certificate of Recognition', date: '10 August 2026', detail: 'Team SABER was selected as one of the outstanding teams among the Top 30 at the competition held on 27 June 2026.', file: 'cyber-arena' },
]
const labs = [
  { title: 'ITC Bank Security Lab', setting: 'Institute of Technology of Cambodia · 2025', text: 'Used Burp Suite to test a simulated banking application for SQL injection, cross-site scripting (XSS), and insecure direct object references (IDOR). Documented findings and proposed fixes.', image: bank, alt: 'ITC Bank lab dashboard showing the exercise categories and progress' },
  { title: 'OWASP Juice Shop Challenges', setting: 'Self-paced lab · 2025', text: 'Completed 20+ challenges covering the OWASP Top 10, including SQL injection, XSS, broken authentication, and IDOR. Used Burp Suite to inspect and modify HTTP requests in the lab.', image: juice, alt: 'Juice Shop storefront with completed challenge notifications' },
]
</script>

<template>
  <a class="skip" href="#about">Skip to content</a>
  <header><div class="wrap bar">
    <a class="brand" href="#hero"><b>SP</b> Sokhom Panha</a>
    <nav aria-label="Main navigation"><a href="#experience">Experience</a><a href="#portfolio">Projects</a><a href="#labs">Labs</a><a href="#education">Education</a><a href="#skills">Skills</a><a href="#testimonials">Credentials &amp; training</a><a href="#contact">Contact</a></nav>
  </div></header>
  <main>
    <section class="hero" id="hero"><div class="wrap intro" id="about">
      <div><p class="eyebrow"><span class="dot"></span> Cybersecurity portfolio</p>
        <h1>Sokhom <em>Panha</em></h1>
        <p class="lede">I’m a fifth-year Computer Science student at the Institute of Technology of Cambodia, specializing in cybersecurity. My practical experience includes network security, firewall configuration, and web application testing.</p>
        <div class="actions">
          <a class="button" href="#portfolio">View Projects <span aria-hidden="true">↘</span></a>
          <a class="button outline" href="/Sokhom-Panha-CV.pdf" target="_blank" rel="noopener" aria-label="View CV (PDF, opens in a new tab)">View CV <span aria-hidden="true">↗</span></a>
          <a class="button outline" href="/Sokhom-Panha-CV.pdf" download>Download CV <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <figure class="portrait"><img src="/portrait.jpg" alt="Portrait of Sokhom Panha" width="680" height="874"><figcaption>Phnom Penh, Cambodia</figcaption></figure>
    </div></section>
    <div class="wrap">
      <section id="experience" class="section split"><h2>Professional<br> experience</h2><article>
        <p class="eyebrow">July 6–30, 2026</p><h3>Network Security &amp; Penetration Testing Intern</h3><p class="org">Proxy Solution Co., Ltd.</p>
        <p>I independently completed <a href="#wireless-project">Secure Wireless Network and Wi-Fi Hotspot Automation</a> during this internship.</p>
        <ul><li v-for="d in duties" :key="d">{{ d }}</li></ul>
        <a class="text-link" href="/evidence/proxy-internship.jpg">View internship completion certificate ↗</a>
      </article></section>
      <section id="portfolio" class="section"><h2>Featured projects</h2><p><a class="text-link" href="#development">Browse development projects ↓</a></p>
        <div class="projects">
          <article class="project" id="wireless-project"><div class="art wireless" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
            <p class="eyebrow">Solo internship project · Proxy Solution</p><h3>Secure Wireless Network and Wi-Fi Hotspot Automation</h3>
            <p>I built this project independently during my internship at Proxy Solution Co., Ltd.</p>
            <details><summary>Technical details</summary><p>I combined FortiGate firewall policies with MikroTik Hotspot access in an EVE-NG simulation.</p></details>
          </article>
          <article class="project"><div class="art matching" aria-hidden="true">K<span>—</span>ID</div>
            <p class="eyebrow">API design &amp; testing</p><h3>K-ID — Khmer Name Matching Service</h3>
            <p>Compares names in Khmer or different Latin spellings to identify records that may refer to the same person.</p>
            <details><summary>My contribution</summary><p>Team Representative for “Wait until tomorrow,” a five-member IT Project Management team at the Institute of Technology of Cambodia. Coordinated planning and progress reporting.</p><ul><li>Set up the repository, branches, and task board. Wrote user stories and acceptance criteria.</li><li>Defined privacy, input-validation, and security requirements. Documented service responsibilities and finalized the comparison API contract.</li><li>Reviewed security and integration readiness. Wrote automated identity and matching tests, improved regression tests, and documented QA results.</li><li>Extended OpenAPI documentation for document scanning and identity matching.</li></ul></details>
          </article>
          <article class="project"><a :href="nearMe"><img class="art" :src="nearMe" alt="Open the NearMe Social nearby feed screenshot"></a>
            <p class="eyebrow">Interaction design</p><h3>NearMe Social</h3><p>A Vue.js and NestJS application where people can connect with others nearby and share posts.</p>
            <details><summary>My contribution</summary><p>Created wireframes and a high-fidelity Figma prototype. Revised navigation and layouts after a heuristic evaluation and prepared screenshots for the team.</p></details>
          </article>
        </div>
      </section>
      <section id="development" class="section">
        <h2>Development projects</h2>
        <div class="pairs">
          <article><a :href="comic"><img class="lab-image" :src="comic" alt="Comic Store storefront with the product offer and shopping navigation"></a>
            <h3>Comic Store</h3><p>Built a responsive Vue.js storefront for browsing products. Implemented interactive cart controls and managed cart state.</p>
          </article>
          <article><a :href="portfolio"><img class="lab-image" :src="portfolio" alt="Earlier portfolio homepage with sidebar navigation and a dark hero section"></a>
            <h3>Portfolio Website</h3><p>Built the earlier portfolio with a Vue.js frontend and NestJS backend. Added scroll animations, a typing effect, and contact API integration.</p>
          </article>
        </div>
      </section>
      <section id="labs" class="section"><h2>Security labs</h2><div class="pairs"><article v-for="lab in labs" :key="lab.title"><a :href="lab.image"><img class="lab-image" :src="lab.image" :alt="lab.alt"></a><p class="eyebrow">{{ lab.setting }}</p><h3>{{ lab.title }}</h3><p>{{ lab.text }}</p></article></div></section>
      <section id="education" class="section split">
        <h2>Education</h2><article><p class="eyebrow">Year 5 of 5 · 2023–present · Expected graduation 2027</p>
          <h3>Bachelor of Engineering in Computer Science</h3><p class="org">GIC department · Institute of Technology of Cambodia · Phnom Penh</p>
          <p>Specializing in cybersecurity, with coursework in network security, ethical hacking, cryptography, and secure software development.</p>
        </article>
      </section>
      <section id="skills" class="section split"><h2>Technical skills</h2><dl><template v-for="[name, tools] in skills" :key="name"><dt>{{ name }}</dt><dd>{{ tools }}</dd></template></dl></section>
      <section id="testimonials" class="section"><h2>Certificates &amp; training</h2><div class="pairs"><article class="credential" v-for="c in credentials" :key="c.file">
        <a :href="'/evidence/'+c.file+'.jpg'"><img :src="'/evidence/'+c.file+'.jpg'" :alt="'Open '+c.event+' '+c.title"></a>
        <div><p class="eyebrow">{{ c.date }}</p><h3>{{ c.event }}</h3><p><strong>{{ c.title }}</strong><br>Ministry of Post and Telecommunications</p><p>{{ c.detail }}</p></div>
      </article></div><article class="training"><p class="eyebrow">Language training · 2024</p><h3>IEAP English Program</h3><p class="org">Pannasastra University of Cambodia</p><p>Completed the Intensive English for Academic Purposes program, developing technical writing and communication skills for documentation and collaboration.</p></article></section>
    </div>
  </main>
  <footer id="contact"><div class="wrap split"><div><p class="eyebrow">Phnom Penh, Cambodia</p><h2>Contact</h2></div><div class="contact"><a href="mailto:sokhompanha70@gmail.com">sokhompanha70@gmail.com</a><a href="tel:+85593596906">093 596 906</a><div><a href="https://github.com/SokhomPanha">GitHub ↗</a> · <a href="/cv.html">View CV ↗</a></div></div></div></footer>
</template>
