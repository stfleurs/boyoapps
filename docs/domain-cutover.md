# Boyo Apps domain cutover

The public site currently uses `https://boyoapps.web.app`. Don't add or verify that URL in Search Console for this change; the following steps are for the approved custom-domain move.

1. Connect the chosen domain to the existing Firebase Hosting site and wait for HTTPS. Keep the existing English and French page paths unchanged; the custom site must serve the same paths.
2. Update `siteConfig.url` and any remaining hard-coded references to the old hostname (search both code and public assets). Build and confirm that the new sitemap, robots sitemap directive, canonical tags, language alternatives, and social URLs use the new HTTPS host. Check that priority pages are 200 and not blocked from indexing.
3. Configure permanent, path-preserving redirects from old URLs to their exact replacements, where the hosting setup allows host-specific rules. A path-wide Firebase rule shared by old and new hostnames could redirect the new site too; do not enable one without checking. If the old host cannot redirect by hostname using the current setup, test an alternate hosting/routing arrangement or use the new-host canonicals as a fallback, not a substitute for redirects. Check for loops and verify contact form delivery.
4. Verify the new domain in Search Console and submit its sitemap when the owner is ready. If a Change of Address is appropriate and available for the old URL, it requires ownership of both properties and working redirects; verify the old property only with the owner's approval. Keep existing site links and directory profiles up to date after the switch.

Google's site-move guide: https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
