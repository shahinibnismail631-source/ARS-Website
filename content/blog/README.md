# Writing articles

Each article is one text file in this folder. The file name becomes the address:
`internal-linking-for-seo.md` is published at `/blog/internal-linking-for-seo`.

## Publish a new article

1. Copy an existing article and rename the file. Use short words joined with hyphens.
2. Put its picture in the matching folder of `public/blog/`: `featured`, `seo`, `geo`, `digital-marketing` or `design`.
   1600 x 900 px works best. Use JPG or PNG, because it is also the picture shown when the article is shared.
3. Change the settings between the two `---` lines, then write below them.
4. Run `npm run dev` and read it at http://localhost:3000/blog.
5. Delete the `draft: true` line, set `publishedAt`, and run `npm run build`.

The blog page, categories, search, related articles, sitemap, RSS feed and service pages update themselves.
If something is missing or misspelt, the build stops and says which file and setting to fix.

## Drafts

`draft: true` keeps an article private. You can see it with `npm run dev`, marked as a draft.
It is left out of the published website completely.

## Settings

| Setting | Needed | What it does |
| --- | --- | --- |
| `title` | Yes | The main heading on the page |
| `seoTitle` | | Title in search results, about 50 characters. Uses `title` if left out |
| `description` | Yes | Search description, about 150 characters |
| `excerpt` | Yes | Short text on the card and under the heading |
| `categories` | Yes | Main one first: `seo`, `geo`, `ai-search`, `digital-marketing`, `meta-ads`, `google-ads`, `social-media-marketing`, `graphic-design`, `branding`, `industry-insights` |
| `publishedAt` | Yes, unless draft | Date as `2027-01-15` |
| `updatedAt` | | Date of the last real change to the article |
| `cover`, `coverAlt` | Yes | Picture path, starting with `/blog/`, and what it shows |
| `featured` | | `true` shows it first on the blog page. The newest featured article is used |
| `editorsPick` | | `true` adds it to "Good Places to Start" |
| `services` | | Service ids from `src/data/services.ts`, such as `seo` or `logo-design` |
| `projects` | | Project slugs from `src/data/projects.ts` |
| `related` | | Article file names without `.md`. Others are added automatically |
| `faqs` | | List of `question` and `answer` |
| `references` | | List of `title`, `publisher` and `url` |
| `cta` | | `title`, `text` and `label` for the box at the end |

## Writing

```md
The introduction comes first, without a heading.

## A main section

### A smaller point

**Bold**, a [link](/services/seo) and a [source](https://example.com).

> **Example:** a highlighted note.

![What the picture shows](/blog/seo/picture.jpg "The caption under it")
```

Main sections become the table of contents. Start with `##`, because the title is already the top heading.
Only use facts, figures and quotations you can support, and link to the source.
Your own experience, examples and results are what make an article worth finding.
