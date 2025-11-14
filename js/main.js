AOS.init()
const burger = document.createElement('div')
const span = document.createElement('span')
const row = document.querySelector('.header__top-row')
const menu = document.querySelector('.header__top-nav')

burger.classList.add('burger')
span.classList.add('span')

row.appendChild(burger)
burger.appendChild(span)

burger.addEventListener('click', () => {
	burger.classList.toggle('active')

	menu.classList.toggle('active')
	if (menu.classList.contains('active')) {
		document.body.style.overflow = 'hidden'
	} else {
		document.body.style.overflow = 'auto'
	}
})
gsap.registerPlugin(ScrollTrigger)

const counters = document.querySelectorAll('.counter')

counters.forEach(counter => {
	const target = +counter.dataset.target
	const isK = counter.innerText.toUpperCase().includes('K') // есть ли K в оригинале?

	gsap.fromTo(
		counter,
		{ innerText: 0 },
		{
			innerText: target,
			duration: 2,
			ease: 'power1.out',
			snap: { innerText: 1 },
			scrollTrigger: {
				trigger: counter,
				start: 'top 85%',
			},
			onUpdate: function () {
				let value = Math.floor(counter.innerText)

				// формат 1 000 → 1K
				if (isK) {
					value = Math.floor(counter.innerText / 1000) + 'K'
				}

				counter.innerText = value
			},
		}
	)
})
