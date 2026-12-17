# KONA IT Advisors website

A static marketing site (plain HTML/CSS/JS, no build step) for KONA IT Advisors.

## Run locally

```sh
cd kona-website
python3 -m http.server 8000
# open http://localhost:8000
```

## Structure

```
kona-website/
  index.html        The site: hero, intro, services, who we serve, contact form
  about.html        About (story, approach, team). Hidden: nothing links to it for now
  styles/styles.css All styles
  js/site.js        Mobile menu toggle, footer year
  js/contact-form.js Contact form, sent through Formspree
  assets/           Logos, favicon, photos (sources in assets/PHOTO-CREDITS.md)
```

The header and footer are repeated in each page. If you change one, change the other.

## Filling in content

Client content is collected in the "Website content collection" doc. Each item there has a **key**, which matches a placeholder in the HTML:

- `{{KEY}}` is a fact we don't have yet, such as `{{CONTACT_PHONE}}`. Find and replace it across **all** pages, because some keys (phone, email) appear in every footer.
- `<!-- CONTENT: KEY -->` marks draft copy written as a stand-in. Replace the text that follows the comment with the client's version, or keep it if they approve.

To see what's still missing:

```sh
grep -rn "{{" kona-website --include=*.html
```

## Contact form (Formspree)

The form on the home page posts to [Formspree](https://formspree.io), which emails each message on. To connect it:

1. Once the business email exists, sign up for Formspree with it (the free plan allows 50 messages a month).
2. Create a form. Formspree gives it an endpoint like `https://formspree.io/f/abcdwxyz`.
3. Replace `{{FORMSPREE_FORM_ID}}` in `index.html` with the ID (`abcdwxyz`).
4. Send a test message from the live site and confirm it in Formspree.

Until then, submitting the form shows a "not connected yet" message.
