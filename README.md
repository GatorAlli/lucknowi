<div align="center">

<img src="./app/icon.svg" alt="Lucknowi logo" width="96" />

# Lucknowi

**Taste of Tradition**

The website for Lucknowi, an Indian and Pakistani restaurant on Khilji Road, Dhaka.

![Next.js](https://img.shields.io/badge/Next.js-16-11110F?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-19-11110F?style=flat-square&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-11110F?style=flat-square&logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5-11110F?style=flat-square&logo=typescript)

[Overview](#overview) • [Getting started](#getting-started) • [Editing content](#editing-content) • [Project structure](#project-structure) • [Brand theme](#brand-theme)

</div>

![The Lucknowi dining room](./public/images/hero-dining-room.jpg)

## Overview

A single-page site built with the Next.js App Router. It takes a visitor from the restaurant's story through its food and menu to a table request.

- **Story and gallery**, with a scroll-driven staircase of photos
- **Signature dishes** carousel and a weekend breakfast feature
- **Full menu** in keyboard-navigable category tabs, with a print option
- **Site search** across sections, dishes and menu items
- **Guided contact form** for reservations, group events, menu questions and feedback

> [!IMPORTANT]
> The contact form does not deliver requests yet. The server action in [`app/actions/contact.ts`](./app/actions/contact.ts) validates each request, logs it to the server console and returns a reference number. Connect email, a CRM or messaging before launch, otherwise visitors will expect a call that never comes.

## Getting started

You need [Node.js](https://nodejs.org/) 20.9 or later and npm.

```bash
git clone https://github.com/GatorAlli/lucknowi.git
cd lucknowi
npm install
npm run dev
```

Then open <http://localhost:3000>. No environment variables are needed.

> [!TIP]
> To try the form's error and retry path in development, include `#fail` in any message.

### Scripts

| Command                | Description                         |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Start the development server        |
| `npm run build`        | Create a production build           |
| `npm start`            | Serve the production build          |
| `npm run lint`         | Lint with ESLint                    |
| `npm run format`       | Format the whole repo with Prettier |
| `npm run format:check` | Check formatting without writing    |

## Editing content

Most restaurant content lives in [`lib/site.ts`](./lib/site.ts):

| Export            | What it holds                                        |
| ----------------- | ---------------------------------------------------- |
| `site`            | Name, address, phone, opening hours and social links |
| `navLinks`        | Section navigation                                   |
| `signatureDishes` | Dishes in the carousel                               |
| `breakfastDishes` | Weekend breakfast features                           |
| `menu`            | Menu categories, items and prices (in taka)          |

Photos are in `public/images/`, and logos are in `public/brand/`.

> [!NOTE]
> Some details are written directly into the code, so a change to the opening hours also needs these updated:
>
> - Reservation days and time slots in [`components/contact/flow.ts`](./components/contact/flow.ts)
> - Visible copy in [`hero.tsx`](./components/hero.tsx), [`story.tsx`](./components/story.tsx), [`breakfast.tsx`](./components/breakfast.tsx) and [`site-search.tsx`](./components/site-search.tsx)
> - The page description in [`app/layout.tsx`](./app/layout.tsx)

## Project structure

```text
app/
  actions/contact.ts   Server action for contact requests
  globals.css          Theme tokens and global styles
  layout.tsx           Fonts and page metadata
  page.tsx             Order of the page sections
components/            Page sections and UI pieces
  contact/             Guided form and its step definitions
lib/
  site.ts              Restaurant details and menu
  client.ts            Scrolling helpers and browser hooks
public/                Photos and brand assets
docs/agents/           Guidance for coding agents
```

The form's steps and validation rules are defined once in `components/contact/flow.ts`, and both the browser and the server use them.

## Brand theme

Colors are defined as Tailwind 4 theme tokens in [`app/globals.css`](./app/globals.css). There is no `tailwind.config` file.

| Color    | Hex       |
| -------- | --------- |
| Onyx     | `#11110F` |
| Linen    | `#F5EEE3` |
| Pale oak | `#D8CABB` |
| Copper   | `#B86A35` |
| Espresso | `#5A2222` |

| Utility             | Typeface             | Used for                          |
| ------------------- | -------------------- | --------------------------------- |
| `font-sans`         | DM Sans              | Body, navigation, prices, buttons |
| `font-heading`      | Cormorant Garamond   | Section headings and menu items   |
| `font-script`       | Oooh Baby            | Hero and featured dishes          |
| `font-promo`        | Montserrat ExtraBold | Promotional headlines             |
| `font-announcement` | Anton                | Availability and offers           |

> [!NOTE]
> This project runs a recent Next.js release with breaking changes from earlier versions. Check the guides in `node_modules/next/dist/docs/` before writing code, and see [`AGENTS.md`](./AGENTS.md) if you work with a coding agent.
