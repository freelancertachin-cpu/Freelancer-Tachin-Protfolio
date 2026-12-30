# Tachin Ahmed — portfolio

React 19 + Vite + TypeScript with plain CSS. Dark steel-blue theme with a light option. The interface is in English.

## Run

    npm ci
    npm run dev       # local server
    npm run lint      # type check
    npm run build     # production build in dist/

## Edit content

Text, services, prices, projects and contact details are in `src/content.ts`.
Design tokens (colors, fonts, spacing) are at the top of `src/styles.css`.
The résumé is `public/Tachin-Ahmed-Resume.pdf`.

## Images and icons

Photos and signature are in `src/assets`. Brand marks in `src/icons.ts` come from
react-icons: Simple Icons (CC0), Lucide (ISC), Tabler (MIT) and Font Awesome Free (CC BY 4.0).
The marks belong to their owners.

Certificates appear only when added to `CERTIFICATES` in `src/content.ts`. Add one only after its date
and issuer are confirmed: put the image in `src/assets`, import it and add an entry.

There is no logo file yet: `src/components/Brand.tsx` draws the name as text, and
`public/favicon.svg` is a temporary "TA" mark.

## Missing information

Sections without real data (testimonials and unfinished case studies) show a marked
placeholder. Add entries to the matching list in `src/content.ts`, or set
`SHOW_PLACEHOLDERS = false` to hide the placeholders.

## Notes

- A push to `main` triggers the deployment workflow.
- The payment view only collects a transaction ID. It never asks for a PIN or OTP.
- Do not put API keys in front-end code: anyone can read them.
