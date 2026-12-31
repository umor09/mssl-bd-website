# Motion System and Solution Ltd. website

Company website built with React and Vite. Each page is prerendered to static HTML, so any static host can serve it.

## Run it

Needs a current Node.js LTS release.

    npm install
    npm run dev        # local development
    npm run build      # production site in dist/
    npm run preview    # serve dist/ locally
    npm test
    npm run lint

`npm run build:preview` makes one self-contained HTML file in `dist-preview/` for sharing a draft.

## Put it online

    npm run zip          # mssl-website.zip, without the images in dev-photos/
    npm run zip:photos   # mssl-website-with-photos.zip, with them

On cPanel: open File Manager, go to the domain's folder (usually `public_html`), upload one zip and
extract it there. The files must land directly in that folder, because page addresses start at the
top of the domain. The zip includes `.htaccess`, which File Manager hides until you turn on
"Show Hidden Files" in its settings. It sets the page shown for unknown
addresses and the redirects to https://mssl-bd.com, and it can replace the file already on the server.

## Change the content

- `src/data/company.js`: phone, email, address, hours and social links. Values left as `null` show as "to be added" on the site.
- `src/data/services.js`: the nine services. Each entry creates its own page.
- `src/data/models.js`: the real models with specifications and sources. Each one creates its own page.
- `src/assets/products/`: product photos, named after the model's slug. A drawing is shown until a photo is added. Credit lines go in `src/data/photo-credits.js`.
- `dev-photos/`: photos that appear only in `npm run dev` and the `:photos` builds. Git ignores them. See the README there.
- `src/assets/photos/`: background photos. Each service uses the one named after its slug. Sources are in `CREDITS.md` there.
- `src/data/products.js`: product ranges and categories, with buying advice.
- `src/data/partners.js`: brand logos on the home page.

## Before launch

- The contact form opens the visitor's email app, addressed to the email in `company.js`, so make sure that mailbox exists.
- Check each maker's rules for using its name and logo.
- Remove models you do not sell, and check that the rest are still current.
- Confirm the service and handover descriptions. They are draft copy.
- On a host that is not Apache or LiteSpeed, set it to serve `404.html` for unknown addresses.
