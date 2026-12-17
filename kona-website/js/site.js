// js/site.js — shared behavior for every page

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('nav-links');

if (navToggle && navLinks) {
	navToggle.addEventListener('click', () => {
		const open = navLinks.classList.toggle('is-open');
		navToggle.setAttribute('aria-expanded', String(open));
	});
}

// Keep the footer copyright year current
document.querySelectorAll('[data-year]').forEach((el) => {
	el.textContent = new Date().getFullYear();
});
