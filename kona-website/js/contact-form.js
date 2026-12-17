// js/contact-form.js — contact form handling
//
// The form posts to Formspree (https://formspree.io), which emails each message
// to the address set on the Formspree form. To connect it, replace
// {{FORMSPREE_FORM_ID}} in index.html with the form's ID (the part after /f/).
// Without JavaScript the form still works: it posts to Formspree directly.

const form = document.getElementById('contact-form');

if (form) {
	const status = form.querySelector('.form-status');
	const button = form.querySelector('button[type="submit"]');

	form.addEventListener('submit', async (event) => {
		event.preventDefault();
		status.textContent = '';

		if (!form.checkValidity()) {
			form.reportValidity();
			return;
		}

		if (form.action.includes('%7B%7B') || form.action.includes('{{')) {
			status.textContent = 'This form is not connected yet. Please call or email us directly.';
			return;
		}

		button.disabled = true;
		status.textContent = 'Sending…';

		try {
			const response = await fetch(form.action, {
				method: 'POST',
				body: new FormData(form),
				headers: { Accept: 'application/json' },
			});
			if (!response.ok) throw new Error(`Formspree returned ${response.status}`);
			form.reset();
			status.textContent = 'Thanks! Your message was sent. We’ll be in touch soon.';
		} catch {
			status.textContent = 'Sorry, your message didn’t send. Please call or email us directly.';
		} finally {
			button.disabled = false;
		}
	});
}
