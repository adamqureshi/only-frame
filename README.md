# OnlyFrame

A fast, static lead-gen landing page for private sellers who want a cash offer on authentic Jacques Marie Mage frames.

## Files

- `index.html` — main landing page
- `styles.css` — styling
- `script.js` — tiny UX script for upload size, selected files, and success redirect URL
- `thank-you.html` — success page after submit
- `.nojekyll` — makes GitHub Pages serve the site cleanly as a plain static site

## Form setup

This version uses FormSubmit so you can deploy on GitHub Pages or Vercel without building a backend.

### What to do after deploy

1. Push the files to GitHub.
2. Enable GitHub Pages for the repo.
3. Open the live site.
4. Submit the form once yourself.
5. Check `adamqureshi@gmail.com` for the FormSubmit activation email.
6. Confirm the form.
7. After that, submissions will route to your inbox.

## Notes

- The form is already wired to `adamqureshi@gmail.com`.
- The script automatically sets the thank-you page URL so it works on GitHub Pages, Vercel, or a custom domain later.
- This version checks upload size client-side and blocks submissions above 10MB total.
- For now the site is positioned only to sellers. That keeps the message clear and avoids the buyer / seller marketplace problem on day one.

## Recommended next step

After you get a few submissions, add:
- a hidden field for UTM tags
- a second page for “Request a specific frame”
- a small CRM / Airtable flow
