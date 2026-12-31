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
- `src/data/products.js`: product ranges and categories.

## Before launch

- Add the office address and hours in `company.js`. The contact form opens the visitor's email app, addressed to the email there.
- Confirm the product ranges and the service and handover descriptions. They are draft copy.
- Set the host to serve `404.html` for unknown addresses.
