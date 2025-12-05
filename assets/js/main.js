/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close')

// Show menu
if(navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu')
    })
}

// Remove menu mobile when link is clicked
if(navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu')
    })
}

const navLink = document.querySelectorAll('.nav__link')

const linkAction = () => {
    navMenu.classList.remove('show-menu')
}

navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () => {
    const scrollUp = document.getElementById('scroll-up')
    this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
                        : scrollUp.classList.remove('show-scroll')
}

window.addEventListener('scroll', scrollUp)

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]')

const scrollActive = () => {
    const scrollDown = window.scrollY

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id'),
              sectionClass = document.querySelector('.nav__link[href*=' + sectionId + ']')

        if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
            sectionClass?.classList.add('active-link')
        } else {
            sectionClass?.classList.remove('active-link')
        }
    })
}

window.addEventListener('scroll', scrollActive)

/*=============== TESTIMONIALS CAROUSEL ===============*/
let currentTestimonial = 0
const testimonialCards = document.querySelectorAll('.testimonials__card')
const totalTestimonials = testimonialCards.length

const prevBtn = document.getElementById('prev-testimonial')
const nextBtn = document.getElementById('next-testimonial')

function showTestimonial(index) {
    testimonialCards.forEach(card => card.style.display = 'none')
    if (testimonialCards[index]) {
        testimonialCards[index].style.display = 'block'
    }
}

if(prevBtn) {
    prevBtn.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials
        showTestimonial(currentTestimonial)
    })
}

if(nextBtn) {
    nextBtn.addEventListener('click', () => {
        currentTestimonial = (currentTestimonial + 1) % totalTestimonials
        showTestimonial(currentTestimonial)
    })
}

// Initialize
showTestimonial(0)

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
    origin: 'bottom',
    distance: '60px',
    duration: 2500,
    delay: 400,
    reset: false
})

sr.reveal(`.home__content, .home__image, .about__content, .features__content, 
           .projects__card, .testimonials__card, .contact__form`, {
    interval: 100
})

// Contact form submission
const contactForm = document.getElementById('contact-form')
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault()
        alert('Terima kasih! Pesan Anda telah dikirim.')
        contactForm.reset()
    })
}
