# Ahmed Farah Mohamed | Founder of DIG Software and AFM-CODING

Source of [afmcoding.com](https://afmcoding.com), the portfolio of Ahmed Farah Mohamed, a Somali full-stack developer in Turkey.

He founded two brands:

- **[DIG Software (DIG Yazılım)](https://xn--dg-hpa.com/en/)**, dıg.com: websites, management systems and mobile apps for hotels, schools and restaurants in Turkey and Somalia. DIG stands for Data, Intelligence and Games.
- **[AFM-CODING](https://afmcoding.com)**: his software and web development brand.

The site is static and published with GitHub Pages.

## Publish

Changes pushed to `main` are deployed automatically by the GitHub Actions workflow.

The custom domain is `afmcoding.com`. To connect it, configure DNS at the provider hosting the domain's nameservers:

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `AHMETfarah22.github.io` |

Remove any conflicting A, AAAA, or CNAME records for `@` and `www`. DNS changes can take time to propagate. After the domain resolves to GitHub Pages, enable **Enforce HTTPS** under the repository's **Settings > Pages**.

## Content and pages

All text lives in `i18n.js` (Turkish, English, Somali; every language has the same keys). The pages are generated from it:

```bash
node build.mjs
```

This writes `index.html` (Turkish), `en/index.html`, `so/index.html`, the about, projects and contact pages of each language, and `sitemap.xml`. The texts of those sub pages are in `SUB` inside `build.mjs`. Do not edit those files by hand; change `i18n.js` or `build.mjs` and run the build. The deploy workflow also runs it on every push.

The content is written into the HTML so search engines read it without running JavaScript. Each language has its own address, title, description, canonical and hreflang links. `app.js` only draws the map and handles the forms.

SEO texts to keep in mind when editing `i18n.js`: `title`, `desc`, `role`, the `note` under Garowe and Çanakkale, and `faq`.

Preview locally:

```bash
python -m http.server 5173
```

## 404 page

`404.html` uses Tailwind CSS, compiled to `assets/tailwind.css` by the deploy workflow (config: `tailwind.config.js`).
