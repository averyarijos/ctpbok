# Custom domain deployment

The site is served at https://ctpbok.org/ (custom domain on GitHub Pages,
DNS at Porkbun: four apex A records to GitHub Pages, `www` CNAME to
`averyarijos.github.io`, plus `_github-pages-challenge-averyarijos` TXT
records for domain verification).

Deployment note: the Pages workflow builds Jekyll with
`--baseurl "${{ steps.pages.outputs.base_path }}"` from
`actions/configure-pages`. Before the custom domain was attached, that
base path was `/ctpbok`, so asset URLs were prefixed `/ctpbok/`. After
attaching or changing a custom domain, the site must be redeployed so
the build picks up the new (empty) base path; otherwise pages served at
the domain root reference `/ctpbok/assets/...` and render unstyled.
This file was added on December 30, 2026 to trigger that redeploy after
ctpbok.org went live.
