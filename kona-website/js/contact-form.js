// js/contact-form.js — contact form handling
//
// For now the form opens the visitor's email app with the message pre-filled,
// addressed to the form's data-recipient. Once we pick a host we can swap this
// for a form service (e.g. Formspree, Netlify Forms) so messages send directly.

const form = document.getElementById('contact-form');

if (form) {
	const status = form.querySelector('.form-status');

	form.addEventListener('submit', (event) => {
		event.preventDefault();
		status.textContent = '';

		if (!form.checkValidity()) {
			form.reportValidity();
			return;
		}

		const recipient = form.dataset.recipient || '';
		if (!recipient.includes('@') || recipient.includes('{{')) {
			status.textContent = 'This form is not connected yet. Please call or email us directly.';
			return;
		}

		const data = new FormData(form);
		const name = data.get('name').trim();
		const lines = [
			data.get('message').trim(),
			'',
			'---',
			`Name: ${name}`,
			`Company: ${data.get('company').trim() || '-'}`,
			`Email: ${data.get('email').trim()}`,
			`Phone: ${data.get('phone').trim() || '-'}`,
		];

		const subject = `Website inquiry from ${name}`;
		window.location.href =
			`mailto:${recipient}?subject=${encodeURIComponent(subject)}` +
			`&body=${encodeURIComponent(lines.join('\n'))}`;

		status.textContent = 'Opening your email app. If nothing happens, email us at ' + recipient + '.';
	});
}
