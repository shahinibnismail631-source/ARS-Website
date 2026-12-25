---
title: "Technical SEO: A Practical Website Checklist"
seoTitle: "Technical SEO Checklist for Any Website"
description: "Work through a practical technical SEO checklist covering indexing, duplicates, structure, speed, mobile use and structured data."
excerpt: "Check the parts of your website that decide whether search engines can reach, read and understand it."
categories: [seo]
publishedAt: 2026-12-25
cover: /blog/seo/technical-seo-checklist.jpg
coverAlt: "A website window with a list of completed checks"
services: [seo]
projects: [auto-accessories-seo]
related: [internal-linking-for-seo, how-search-and-ai-discover-content, seo-vs-geo]
cta:
  title: "Not Sure What to Fix First?"
  text: "Send me your website address and tell me what worries you. I can help you put the problems in a sensible order."
  label: "Ask for an SEO Review"
faqs:
  - question: "How often should I check technical SEO?"
    answer: "A short monthly check suits most small websites. Check again after a redesign, a change of domain or a new plugin, because these are common moments for something to break."
  - question: "Do I need a developer?"
    answer: "Not for the checks. You can test indexing, speed and structured data with free tools. You may need a developer to fix redirects, scripts or template problems, and a clear list of examples will save them time."
  - question: "Which problem should I fix first?"
    answer: "Fix anything that stops important pages from being reached or indexed. Next come duplicates and broken links, then speed and structured data. A fast page still cannot help you if search engines are told not to index it."
  - question: "Does a perfect speed score improve rankings?"
    answer: "Not by itself. Speed is part of a good page experience, but relevant and helpful content matters too. Aim for a page that feels quick to real visitors, not a perfect score."
references:
  - title: "SEO Starter Guide"
    publisher: "Google Search Central"
    url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide"
  - title: "Page indexing report"
    publisher: "Google Search Console Help"
    url: "https://support.google.com/webmasters/answer/7440203"
  - title: "Block Search indexing with noindex"
    publisher: "Google Search Central"
    url: "https://developers.google.com/search/docs/crawling-indexing/block-indexing"
  - title: "How to specify a canonical URL"
    publisher: "Google Search Central"
    url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls"
  - title: "Web Vitals"
    publisher: "web.dev"
    url: "https://web.dev/articles/vitals"
  - title: "General structured data guidelines"
    publisher: "Google Search Central"
    url: "https://developers.google.com/search/docs/appearance/structured-data/sd-policies"
---

Technical SEO sounds like a job for programmers. Most of it comes down to three plain questions. Can search engines reach your pages? Can they tell which version matters? Can people use the page comfortably when they arrive?

This checklist follows that order. **Start at the top, because the first problems can cancel out everything below them.** You need a browser, access to Google Search Console and your five most important pages.

## Can your pages be found and indexed?

A page has to be in Google's index before it can appear in search results.

### Check your key pages

Search Google for `site:yourwebsite.com`, using your own domain. You should see a sample of your pages. Google suggests this simple search for websites with fewer than 500 pages, before you spend time in the [Page indexing report](https://support.google.com/webmasters/answer/7440203).

Then paste each important address into the URL Inspection tool in Search Console. It tells you whether that page is indexed and, if not, gives a reason.

### Do not confuse robots.txt and noindex

These two are mixed up often, and the mistake can be costly.

| Tool | What it does | Use it when |
| --- | --- | --- |
| robots.txt | Asks crawlers not to visit an address | You want to manage crawling |
| noindex | Asks search engines not to list a page | You want a page kept out of results |

Google can only obey a noindex rule [if it is allowed to visit the page](https://developers.google.com/search/docs/crawling-indexing/block-indexing). If robots.txt blocks the same page, the rule is never seen, and the address can still appear in results. Neither tool protects private information. Use a password for that.

> **After a redesign:** check that the noindex setting from the test website did not come with you to the live one. In WordPress, look for "Discourage search engines from indexing this site" under Settings, then Reading.

### Submit a sitemap

A sitemap lists the pages you want search engines to know about. Many website platforms create one for you, often at `/sitemap.xml`. Submit it in Search Console and make sure it contains only live, useful pages. It helps with discovery, but it does not guarantee that a page will be indexed.

## Is there one clear version of each page?

The same page can sometimes open at several addresses. Try these four with your own domain:

- `http://yourwebsite.com`
- `https://yourwebsite.com`
- `http://www.yourwebsite.com`
- `https://www.yourwebsite.com`

All of them should end at one secure `https` address. If two versions stay open separately, ask your host or developer to redirect one to the other.

Filters, tracking links and copied product pages can create duplicates too. A canonical tag names the version you prefer. Google treats both redirects and canonical tags as [strong signals](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), and being listed in a sitemap as a weaker one. Make sure they all point to the same address.

## Is the structure easy to follow?

- **Titles:** give every page its own title that says what the page is about.
- **Headings:** use one main heading, then subheadings in a logical order.
- **Addresses:** prefer `/seat-covers` to `/page?id=482`.
- **Internal links:** every important page should be linked from another relevant page. This [internal linking guide](/blog/internal-linking-for-seo) includes a 30-minute audit.
- **Broken pages:** if a page has moved, redirect the old address to its closest match. If it has gone and nothing replaces it, a normal "not found" page is fine.

Avoid sending every deleted page to the homepage. A visitor who wanted seat covers will not know why they landed there.

## Is it fast and comfortable on a phone?

Google uses the mobile version of your content for indexing and ranking. If something important appears only on the desktop version, Google may miss it.

Open your main page on your own phone, using mobile data. Can you read it without zooming? Can you tap the buttons easily? Does anything jump while the page loads?

### Core Web Vitals in plain words

Core Web Vitals measure three parts of that experience. These are the [recommended targets](https://web.dev/articles/vitals):

| Measure | The question it answers | Good result |
| --- | --- | --- |
| Largest Contentful Paint (LCP) | How soon does the main content appear? | 2.5 seconds or less |
| Interaction to Next Paint (INP) | How quickly does the page respond to a tap? | 200 milliseconds or less |
| Cumulative Layout Shift (CLS) | How much does the page jump around? | 0.1 or less |

A page passes when at least 75 percent of visits meet each target. Test yours with [PageSpeed Insights](https://pagespeed.web.dev/). A small website may not have enough visitors for real-world data, so you may only see a lab test. Treat that as a guide.

### Where to look first

1. **Images:** a photo from a camera can be far larger than the space it fills. Resize it and save it in a modern format such as WebP.
2. **Scripts:** remove chat boxes, trackers and plugins you no longer use.
3. **Fonts:** keep to the few styles you need.
4. **Space:** set image sizes in the page so that text does not move when pictures load.

## Does structured data match the page?

Structured data labels facts in a format machines can read. Useful types for a small business include:

- **LocalBusiness** for your address, opening hours and phone number
- **Product** for items you sell
- **Article** for blog posts
- **BreadcrumbList** for the path to a page

Only label [what visitors can see](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) on the page. Adding false reviews or hidden details breaks Google's guidelines. Check your work with the [Rich Results Test](https://search.google.com/test/rich-results). A valid result makes a page eligible for a richer listing, but Google does not promise to show one.

## The checklist

Copy this list and work from top to bottom.

1. Your five key pages are indexed.
2. No important page has a noindex rule or is blocked in robots.txt.
3. Every version of your domain leads to one `https` address.
4. A clean sitemap is submitted in Search Console.
5. Canonical tags point to the versions you want people to find.
6. Every key page is linked from another relevant page.
7. Moved pages redirect to a close match, and broken links are fixed.
8. Each page has its own title and one main heading.
9. Pages are easy to read and use on a phone.
10. Large images and unused scripts are under control.
11. Core Web Vitals meet the targets, or you know what to fix next.
12. Structured data is valid and matches the visible page.

## When the technical work is not the problem

A healthy website can still get few clicks. In the search report for an [auto accessories shop in Sharjah](/portfolio/auto-accessories-seo), Google showed the site about 139,000 times in six months and people clicked 422 times. The average position was 29.7.

Those pages were indexed and appearing in results. The room for improvement was in ranking higher and giving people a better reason to click. That usually means stronger content, clearer titles and better links, not another technical audit.

## The takeaway

Inspect one page today: the page that brings you the most valuable enquiries. If it is indexed, linked and comfortable on a phone, move to the next one. If it is not, you have found your first job.

When you would like a second pair of eyes, see [what my SEO service includes](/services/seo).
