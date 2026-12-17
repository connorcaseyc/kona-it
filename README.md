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
  index.html        Home (hero, intro, services, who we serve, call to action)
  about.html        About (story, approach, team)
  contact.html      Contact (direct contact details + message form)
  styles/styles.css All styles
  js/site.js        Mobile menu toggle, footer year
  js/contact-form.js Contact form (opens the visitor's email app until we pick a form service)
  assets/           Logos, favicon, photos
```

The header and footer are repeated in each page. If you change one, change all three.

## Filling in content

Client content is collected in the "Website content collection" doc. Each item there has a **key**, which matches a placeholder in the HTML:

- `{{KEY}}` is a fact we don't have yet, such as `{{CONTACT_PHONE}}`. Find and replace it across **all** pages, because some keys (phone, email) appear in every footer.
- `<!-- CONTENT: KEY -->` marks draft copy written as a stand-in. Replace the text that follows the comment with the client's version, or keep it if they approve.

To see what's still missing:

```sh
grep -rn "{{" kona-website --include=*.html
```
