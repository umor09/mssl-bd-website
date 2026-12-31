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

## Change the content

- `src/data/company.js`: phone, email, address, hours and social links. Values left as `null` show as "to be added" on the site.
- `src/data/services.js`: the nine services. Each entry creates its own page.
- `src/data/products.js`: product ranges and categories. Each range creates its own page.
- `src/data/partners.js`: brand logos on the home page.

## Before launch

- The contact form opens the visitor's email app, addressed to the email in `company.js`, so make sure that mailbox exists.
- Confirm the brands in `partners.js`, and check each maker's rules for using its logo.
- Confirm the product ranges and the service and handover descriptions. They are draft copy.
- Set the host to serve `404.html` for unknown addresses.
