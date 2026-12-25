# ARS Digital

The portfolio and business website of **Abdul Rahman Shahin**, a strategic digital marketer, SEO and GEO specialist and graphic designer
who works under the name **ARS Digital**. It will be published at https://shahinismail.com.

## About this project

The website introduces ARS Digital, explains its services, shows finished work, shares articles and lets visitors send an enquiry.
The design is built around one idea, **RISE**: climbing steps, a black, purple, white and lime palette, and a custom cursor.

| Page | What it is for |
| --- | --- |
| Home | Introduces the brand, services and selected work |
| About | Who Abdul Rahman Shahin is and how he works |
| Services | An overview, plus a page each for SEO, GEO, Meta Ads, Google Ads, social media marketing, poster design, logo design and brand identity |
| Portfolio | Projects that can be filtered by type, each with its own page |
| Blog | Articles on SEO, GEO, marketing and design |
| Contact | An enquiry form, email, WhatsApp and LinkedIn |

**Main features**

- Works on phones, tablets and computers, by keyboard, and with reduced motion
- Search titles, share pictures, structured data, sitemap, `robots.txt`, `llms.txt` and an RSS feed, all made during the build
- Text, projects and articles kept in simple files, so updates do not need design work
- Contact form through FormSubmit, without a database or server to look after
- Optional Google Analytics that loads only after a visitor agrees

**Built with**

| Tool | Used for |
| --- | --- |
| Next.js and React | Pages and components |
| TypeScript | Finds mistakes before visitors do |
| Tailwind CSS | Styling |
| Motion | Animation and the RISE cursor |
| Lucide React | Icons |
| React Markdown | Turns article files into pages |
| Sharp | Prepares artwork for share pictures |
| Vinext, Vite and the Cloudflare tools | Package the finished website for Cloudflare Workers |

It needs Node.js to run and nothing else. No AI tool, subscription or online editor is involved.

**Quick start:** `npm install`, then `npm run dev`, then open http://localhost:3000. The full steps are below.

## Guide

[1 Node.js](#1-install-nodejs) · [2 VS Code](#2-open-the-project-in-visual-studio-code) · [3 Dependencies](#3-install-the-dependencies) ·
[4 Development](#4-run-the-development-server) · [5 Pages](#5-edit-the-pages) · [6 Images and logo](#6-replace-images-and-the-logo) · [7 Projects](#7-add-a-portfolio-project) ·
[8 Articles](#8-publish-a-blog-article) · [9 Colours and fonts](#9-change-colours-and-fonts) · [10 SEO](#10-change-seo-metadata) · [11 Contact form](#11-configure-the-contact-form) ·
[12 Production build](#12-run-a-production-build) · [13 GitHub](#13-push-changes-to-github) · [14 Deploy](#14-deploy-updates) · [Problems](#if-something-goes-wrong)

## 1. Install Node.js

1. Go to https://nodejs.org and download the **LTS** version. This project needs version 22.19 or newer.
2. Run the installer and keep the suggested settings.
3. Open a new terminal and check it. Each command should print a version number:

```
node -v
npm -v
```

On Windows, if PowerShell says that running scripts is disabled, type `npm.cmd` instead of `npm`, or use Command Prompt.

## 2. Open the project in Visual Studio Code

1. Install it from https://code.visualstudio.com.
2. If you have a ZIP file, extract it first. Do not work inside the ZIP. A folder outside OneDrive, such as `C:\Projects`, works best.
3. Choose **File > Open Folder** and select the folder that contains `package.json`.
4. Open a terminal with **Terminal > New Terminal**. Type the commands below there.

Useful extensions: **ESLint** and **Tailwind CSS IntelliSense**.

## 3. Install the dependencies

```
npm install
```

This creates `node_modules`. You need an internet connection. Run it again after downloading the project somewhere new, or when `package.json` changes.

## 4. Run the development server

```
npm run dev
```

Open http://localhost:3000. Pages refresh when you save a file. Press **Ctrl + C** in the terminal to stop.

No settings file is needed. To try Analytics or verification codes, copy `.env.example` to `.env.local` and fill in what you use.

## 5. Edit the pages

Most text is in `src/data`. Change the words between the quotation marks and leave the names, commas and brackets as they are.

| Page | Route file | Main content |
| --- | --- | --- |
| Home `/` | `src/app/page.tsx` | `src/data/home.ts`, sections in `src/sections/home` |
| About `/about` | `src/app/about/page.tsx` | `src/data/about.ts`, `src/data/tools.ts`, story in `src/sections/about/Story.tsx` |
| Services `/services` | `src/app/services/page.tsx` | `src/data/service-details.ts` |
| One service `/services/seo` | `src/app/services/[slug]/page.tsx` | The same file. Names, short summaries and icons are in `src/data/services.ts` |
| Portfolio `/portfolio` | `src/app/portfolio/page.tsx` | `src/data/projects.ts` |
| One project | `src/app/portfolio/[slug]/page.tsx` | The same file |
| Blog `/blog` | `src/app/blog/page.tsx` | `content/blog/*.md`, categories and author in `src/data/blog.ts` |
| One article | `src/app/blog/[slug]/page.tsx` | Its own file in `content/blog` |
| Contact `/contact` | `src/app/contact/page.tsx` | `src/data/contact.ts`, sections in `src/sections/contact` |
| Legal pages | `src/app/privacy-policy`, `src/app/terms-and-conditions` | In the page file |

Things used in many places are kept once:

| To change | Edit |
| --- | --- |
| Name, brand, email, WhatsApp, domain | `src/data/site.ts` |
| LinkedIn, Instagram, Behance, Facebook | `src/data/socials.ts` |
| Menu and footer links | `src/data/navigation.ts` |
| Questions and answers | `src/data/faqs.ts`, and `src/data/service-details.ts` for one service |
| Testimonials (hidden until you add real ones) | `src/data/testimonials.ts` |

A large section heading that is not in `src/data` is in its section file. In VS Code, press **Ctrl + Shift + F** and search for the words you see on the page.

### Where everything is

| Folder | Holds |
| --- | --- |
| `src/app` | Routes. Pages assemble sections and stay short |
| `src/sections` | Blocks that make up a page |
| `src/components` | Reusable parts: `layout`, `cursor`, `motion`, `ui`, `cards` |
| `src/data` | Names, links and content |
| `src/lib` | Helpers for metadata, structured data, motion, fonts, the form and Analytics |
| `src/styles` | `tokens.css` (colours, type, spacing) and `globals.css` |
| `content/blog` | Articles |
| `public` | Images and fonts |
| `docs/LAUNCH.md` | Hosting, domain, Search Console, Analytics and AI crawlers |
| `cloudflare.config.ts`, `vite.config.ts`, `public/_headers`, `scripts/worker-files.ts` | Cloudflare Workers settings |

## 6. Replace images and the logo

- **Any image:** save the new picture in `public`, then change its path and its `alt` text where it is used. A path starts after `public`, for example
  `/portfolio/logo-design/name/picture.webp`. If the size changed, update the width and height too.
- **Names:** use lowercase words joined with hyphens. Give a replacement a new name, because browsers keep old pictures for a day.
- **Your portrait:** replace `public/images/abdul-rahman-shahin.webp` (1200 x 1500), or change `portrait` in `src/data/site.ts`.
- **Service illustrations:** `public/images/services`. Paths are in `src/data/service-details.ts`.
- **Logo:** the header and footer use a text logo in `src/components/layout/Logo.tsx`. Save your file in `public/images/logos` and replace the two outer
  `<span>` elements there with `<Image src="/images/logos/ars-digital-logo-white.svg" alt="" width={140} height={32} />`. Add `import Image from "next/image";` at the top.
- **Browser icon:** `src/app/icon.svg`. The phone icon is drawn in `src/app/apple-icon.tsx`, and the logo on share pictures in `src/app/social/[file]/route.tsx`.

More about folders and sizes: [public/images/README.md](public/images/README.md).

## 7. Add a portfolio project

1. Put a WebP copy of the artwork in `public/portfolio/<category>/<project>/`, with a name that says what it shows. Keep the original somewhere safe.
2. Copy this into the `projects` list in `src/data/projects.ts` and change the words:

```ts
{
  slug: "project-name",
  title: "Project Name",
  categories: ["poster-design"],
  summary: "One sentence for the card.",
  cover: "/portfolio/poster-design/project-name/summer-sale-poster.webp",
  coverAlt: "What the picture shows",
  coverShape: "poster", // leave out for wide images
  scope: ["Event poster"],
  overview: "What it is and what was made.",
  services: ["poster-design"],
  groups: [
    {
      title: "The poster",
      layout: "board", // or "posters", "carousel", "screen"
      images: [image("poster-design/project-name/summer-sale-poster", "What the picture shows", 1080, 1350)],
    },
  ],
},
```

The filters, project page, related work, homepage and sitemap update themselves.

- **Show it on the homepage:** add `featured: true`. The first three are used, in list order.
- **Tell more of the story:** add `objective`, `challenge`, `strategy`, `execution`, `outcome`, `creativeDirection`,
  `designProcess`, `palette` or `typography`.
- **SEO and marketing work:** add `websiteUrl`, `targetKeywords`, `searchStrategy`, `technicalImprovements`,
  `contentStrategy` or `report`. Use verified figures only.
- Anything you leave out stays hidden.

To remove a project, delete its block. If an article lists it under `projects`, remove it there too.

## 8. Publish a blog article

1. Copy an article in `content/blog` and rename it. `my-new-article.md` becomes `/blog/my-new-article`.
2. Add a picture to `public/blog/<category>/`.
3. Change the settings between the two `---` lines, then write below them.
4. Preview it with `npm run dev`.
5. Delete `draft: true`, set `publishedAt`, run `npm run build` and push the change (step 13).

The blog page, categories, related articles, sitemap and RSS feed update themselves. If a setting is missing, the build stops and names it.
All settings are explained in [content/blog/README.md](content/blog/README.md). The newsletter section appears once a provider is set in `src/data/blog.ts`.

## 9. Change colours and fonts

**Colours:** edit the four `--color-` values at the top of `src/styles/tokens.css`. The whole website follows. Then use the same values in `brandColors` in
`src/data/site.ts` (share pictures and phone icon) and in `src/app/icon.svg`. Service illustrations are separate SVG files with their own colours.
Check that text is still easy to read: a contrast of at least 4.5 to 1.

**Font sizes and spacing:** also in `src/styles/tokens.css`.

**Font:** Inter is loaded in `src/lib/fonts.ts`. To use another one:

1. Copy the font file to `src/styles` with a simple name, such as `poppins-regular.ttf`. Supplied families are in `public/fonts`. WOFF2 files load fastest.
2. Change `src` in `src/lib/fonts.ts`. For a font with one file per weight, use a list:
   `src: [{ path: "../styles/poppins-regular.ttf", weight: "400" }, { path: "../styles/poppins-bold.ttf", weight: "700" }]` and delete the `weight` and `style` lines below it.
3. Share pictures use their own file, set in `src/app/social/[file]/route.tsx`.

`inter-latin.woff2` covers Latin letters. For Arabic, Malayalam or another script, add a font that includes it.

## 10. Change SEO metadata

| To change | Edit |
| --- | --- |
| Search title, description and share headline of a page | `src/data/seo.ts` |
| The same for an article | `seoTitle`, `description` and `cover` at the top of the article |
| The same for a project | `title`, `summary` and `categories` in `src/data/projects.ts` |
| Domain used in canonical links and the sitemap | `url` and `domain` in `src/data/site.ts` |
| Structured data (schema) | `src/lib/schema.ts` |
| Crawler rules (`robots.txt`) | `src/data/crawlers.ts` |

Aim for a title of about 50 characters, a description of about 150, and different words on every page.
Share pictures, `/sitemap.xml`, `/robots.txt`, `/llms.txt` and `/llms-full.txt` are made during the build. The privacy policy and terms carry `noindex` on purpose.

## 11. Configure the contact form

Enquiries go to the email address in `src/data/site.ts` through [FormSubmit](https://formsubmit.co/documentation). There is no password or API key.
If you change that address, activate the form again.

### Activate it (needed once)

1. Deploy or test the website.
2. Submit the contact form once. **The page shows the error message this time. That is correct**, because nothing is delivered before activation.
3. Open shahinibnismail631@gmail.com.
4. Find the FormSubmit activation email. Look in Spam and Promotions too.
5. Click the confirmation link.
6. Submit another test enquiry. The page should now show the success message.
7. Verify that the notification reaches the inbox, then press Reply and check that it is addressed to the visitor.

Repeat these steps on https://shahinismail.com after launch, because FormSubmit may ask you to confirm a new website address.
Do not treat the form as working until step 7 has succeeded on the live site.

### Settings

- **Private address:** FormSubmit sends you a random string when you activate. Put it in `NEXT_PUBLIC_FORMSUBMIT_ID` (see `.env.example`) to use it instead of your email.
  Your email is still shown on the website, so this only hides it from the form code.
- **Fields and checks:** `src/sections/contact/EnquiryForm.tsx` and `src/lib/enquiry.ts`.
- **Service options and messages:** `src/data/contact.ts`.

### Limits to know about

- Checks in the browser help visitors, but they are not security. Anyone can send data straight to a public form address.
  FormSubmit does the checking on its server, and this website has no server-side check of its own.
- The hidden `_honey` field catches simple robots only.
- CAPTCHA is left on (there is no `_captcha` setting). A form that stays on the page cannot display FormSubmit's CAPTCHA screen, so
  if the service asks for one, the visitor sees the error message and your email address.
- A success message means FormSubmit accepted the enquiry. It cannot prove that Gmail put it in the inbox, so check Spam now and then.
- FormSubmit is a free outside service. It can be slow, limit traffic or change. It says it keeps submissions for 30 days, without uploaded files.
- Do not ask for passwords, payment details or identity documents in this form.

## 12. Run a production build

```
npm run lint
npm run typecheck
npm run build
npm start
```

Open http://localhost:3000. This is what visitors will get. Stop `npm run dev` before you build. Always build before you publish, because the build finds broken settings.

## 13. Push changes to GitHub

**The first time**

1. Install Git from https://git-scm.com and create an account at https://github.com. Restart VS Code.
2. Tell Git who you are:

```
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

3. On GitHub, create a new **private** repository. Do not add a README, licence or .gitignore, because they are already here.
4. In the project folder, run these with your own address:

```
git init -b main
git add .
git commit -m "ARS Digital website"
git remote add origin https://github.com/YOUR-NAME/YOUR-REPOSITORY.git
git push -u origin main
```

**Every time after that**

```
git add .
git commit -m "Say what you changed"
git push
```

You can do the same with the **Source Control** button in VS Code.

`.gitignore` keeps `node_modules`, `.next`, real `.env` files and `portfolio-originals` off GitHub. Never put a password or key in any other file.

## 14. Deploy updates

The first launch, including the domain, is explained in [docs/LAUNCH.md](docs/LAUNCH.md).
After that, Cloudflare Workers builds and publishes the website each time you push to `main`:

1. Run `npm run build` on your computer.
2. Commit and push (step 13).
3. Wait for Cloudflare to show that the deployment is ready, then look at the live page.

To try the Cloudflare version on your computer first, run `npm run build:vinext`, then `npm run start:vinext`.

If the build fails, the previous version stays online. To undo a change, choose an earlier deployment in the Cloudflare dashboard.
Environment variables are set in Cloudflare as build variables, not on GitHub. Deploy again after changing one.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| `npm` is not recognised | Install Node.js, then open a new terminal |
| Port 3000 is in use | Stop the other terminal with Ctrl + C, or run `npm run dev -- -p 3001` |
| `Module not found` | Run `npm install` |
| The build names a file and line | Open it. A missing comma or quotation mark is the usual cause. Ctrl + Z undoes your change |
| A page looks old after a build, or `.next` cannot be removed | OneDrive is syncing generated files. Pause it and build again, or move the project outside OneDrive |

To update packages safely, run `npm outdated`, change one at a time, then run the four commands in step 12.
Next.js may add `AGENTS.md` to the folder. It is a note for coding tools, and the website does not use it.

## Rules for later work

1. Extend existing components; do not replace or duplicate working ones.
2. Four colours only: black, purple, white, lime. Softer tones are opacities (`text-white/70`).
3. Lime is for CTAs, active states and RISE. Text on lime is black.
4. Purple is too dark for small text on black. Use it for fills, gradients and large shapes.
5. Content belongs in `src/data`, never hard-coded in components.
6. Use `Reveal`, `Stagger` and `src/lib/motion.ts` for animation.
7. Build pages with `PageIntro` (one h1 each) and `pageMetadata`.
8. Entries with `isSample: true` are hidden from search engines. Replace them before launch.

## RISE cursor

It adapts to links, buttons, images, fields and text automatically. Force a mode on any element with
`data-cursor="image"` (or `link`, `button`, `field`, `text`, `default`).
Shapes are in `src/components/cursor/cursor-modes.ts`. Touch and reduced-motion visitors keep their normal cursor.
