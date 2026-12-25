# Launch guide for shahinismail.com

## 1. Put the project on GitHub

Follow "13. Push changes to GitHub" in the main README. Choose a **private** repository.

`.env.local`, `node_modules`, `.next` and `portfolio-originals` are left out on purpose. Keep your own backup of
`portfolio-originals`, because GitHub will not have it.

## 2. Host it on Cloudflare Workers

The project is set up for Cloudflare Workers with Vinext, the tool Cloudflare recommends for Next.js. Vinext is still in beta,
so test the Cloudflare version after every package update (see "Test it on your computer" below).

### Connect GitHub

1. Push the project to GitHub. Create a free account at https://dash.cloudflare.com and confirm your email.
2. Open **Workers & Pages > Create application > GitHub**. Sign in to GitHub and allow access to this repository only.
3. Choose the repository and fill in:

| Setting | Value |
| --- | --- |
| Name | `ars-digital` (must match `name` in `cloudflare.config.ts`) |
| Production branch | `main` |
| Build command | `npm run build:vinext` |
| Deploy command | `npx vinext-cloudflare deploy --skip-build` |
| Root directory | leave as it is |
| Preview builds for other branches | off |

   Replace the suggested `npx wrangler deploy`. It is for a different kind of project and will not work here.
4. Add the build variables you need (section 4). They must be **build** variables, because the pages are made during the build.
5. Choose **Save and Deploy**. When the build log ends without an error, open the `workers.dev` address it shows.
6. Check the home page, a blog article, a picture, a wrong address (it should show the 404 page) and the contact form.

If you want a preview for each branch later, turn on preview builds with the command `npx cf previews deploy`.

### Test it on your computer

```
npm run build:vinext
npm run start:vinext
```

The second command shows the address to open. This runs the finished website in Cloudflare's own runtime.
For everyday work keep using `npm run dev`.

### Limits of the free plan

100,000 requests a day, 10 ms of processing for each request, and 5,000 different resized pictures a month.
Check the current numbers in the Cloudflare dashboard before launch.

### Another host

Any host that runs Next.js 16 also works, with `npm run build` and `npm run start`. The Cloudflare files are then ignored.

## 3. Connect the domain

1. In Cloudflare choose **Add a domain**, enter `shahinismail.com` and pick the free plan.
2. Check that every DNS record was copied, above all the email (MX and TXT) records.
3. At the company where you bought the domain, replace the nameservers with the two Cloudflare gives you.
   Wait until Cloudflare shows the domain as **Active**.
4. Open **Workers & Pages > ars-digital > Settings > Domains & Routes > Add > Custom Domain** and add `shahinismail.com`.
   If Cloudflare says a record already exists, remove the old A or CNAME record for `shahinismail.com` first. Never remove MX records.
5. For `www`, add a DNS record: type `AAAA`, name `www`, address `100::`, proxy on. Then open **Rules > Redirect Rules**
   and use the **Redirect from WWW to root** template with status 301.
6. Turn on **SSL/TLS > Edge Certificates > Always Use HTTPS**.
7. Check that all four of these end at `https://shahinismail.com`:
   `http://shahinismail.com`, `https://shahinismail.com`, `http://www.shahinismail.com`, `https://www.shahinismail.com`.

The canonical addresses, sitemap and shared-link pictures already use `https://shahinismail.com`. The domain is set once, in `src/data/site.ts`.

If you rename a page later, add a permanent redirect from the old address in `next.config.ts` (`redirects`).

## 4. Environment variables

All are optional. For your own computer, copy `.env.example` to `.env.local`. For the live site, add them in Cloudflare
under **Settings > Build > Build variables and secrets**, then deploy again.

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID (`G-...`). Turns on analytics and the consent question |
| `GOOGLE_SITE_VERIFICATION` | Search Console "HTML tag" value |
| `BING_SITE_VERIFICATION` | Bing Webmaster Tools "HTML Meta Tag" value |
| `NEXT_PUBLIC_FORMSUBMIT_ID` | FormSubmit's private random string, used instead of your email in the form |

Names that start with `NEXT_PUBLIC_` can be seen by visitors, so never put a password or secret in them.

## 5. Google Search Console

1. Go to https://search.google.com/search-console and add a **Domain** property for `shahinismail.com`.
2. Add the TXT record it gives you at your domain company, then press Verify. This covers http, https and www.
   (With a **URL prefix** property instead, use `GOOGLE_SITE_VERIFICATION`.)
3. Open **Sitemaps** and submit `https://shahinismail.com/sitemap.xml`.
4. Use **URL Inspection** on the home page, `/services` and your best article, then **Request indexing**.
5. Look at **Page indexing** and **Core Web Vitals** after a few weeks. A new site has no field data at first.

## 6. Bing Webmaster Tools

Go to https://www.bing.com/webmasters. Import the site from Search Console, or add it yourself and use `BING_SITE_VERIFICATION`.
Submit the same sitemap.

## 7. Google Analytics and conversions

1. Create a GA4 property and a Web data stream for `https://shahinismail.com`.
2. Put the measurement ID in `NEXT_PUBLIC_GA_ID` and deploy again.
3. Visitors are asked first. Analytics loads only after **Accept**, so numbers will be lower than real traffic.
4. A confirmed enquiry sends the event `generate_lead`. Mark it as a **key event** in Analytics. Form contents are never sent.

## 8. FormSubmit

Follow "Contact form" in the main README on the live site: submit once, click the activation link in the inbox, submit again, and check that it arrives.

## 9. Check the live site

- Structured data: https://search.google.com/test/rich-results and https://validator.schema.org
- Speed: https://pagespeed.web.dev
- Shared links: paste a page into a LinkedIn or WhatsApp message to yourself.
- `https://shahinismail.com/robots.txt`, `/sitemap.xml` and `/llms.txt` should open. Some hosts and firewalls can block AI crawlers
  even when robots.txt allows them, so look at the host's bot settings.

## AI crawlers

The rules are in `src/data/crawlers.ts`. Search and AI search crawlers are always allowed. Set `allowAiTraining` to `false` to ask
AI companies not to train on the website. That includes `Google-Extended`, which also affects how Gemini can use your pages.
It does not affect Google Search. robots.txt is a request that well-behaved crawlers follow, not a lock.

`/llms.txt` and `/llms-full.txt` are made from the website's own content. They help tools that choose to read them. They do not
guarantee rankings or AI recommendations, and Google Search does not use them.
