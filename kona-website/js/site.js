// js/site.js — shared behavior for every page

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('nav-links');

if (navToggle && navLinks) {
	navToggle.addEventListener('click', () => {
		const open = navLinks.classList.toggle('is-open');
		navToggle.setAttribute('aria-expanded', String(open));
	});

	// Close the mobile menu after jumping to a section on this page
	navLinks.querySelectorAll('a[href^="#"]').forEach((link) => {
		link.addEventListener('click', () => {
			navLinks.classList.remove('is-open');
			navToggle.setAttribute('aria-expanded', 'false');
		});
	});
}

// Keep the footer copyright year current
document.querySelectorAll('[data-year]').forEach((el) => {
	el.textContent = new Date().getFullYear();
});

// Highlight the nav link for the section being viewed: Contact once the
// contact section fills the lower half of the screen, Home otherwise.
const contactSection = document.getElementById('contact');
const homeLink = document.querySelector('.nav-links a[href="#top"]');
const contactLink = document.querySelector('.nav-links a[href="#contact"]');

if (contactSection && homeLink && contactLink) {
	let ticking = false;

	const updateCurrent = () => {
		ticking = false;
		const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
		const inContact = atBottom || contactSection.getBoundingClientRect().top < window.innerHeight / 2;
		const active = inContact ? contactLink : homeLink;
		const inactive = inContact ? homeLink : contactLink;
		active.setAttribute('aria-current', 'page');
		inactive.removeAttribute('aria-current');
	};

	window.addEventListener(
		'scroll',
		() => {
			if (!ticking) {
				ticking = true;
				requestAnimationFrame(updateCurrent);
			}
		},
		{ passive: true },
	);
	updateCurrent();
}
