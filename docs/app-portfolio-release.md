# App portfolio release preparation

This change does not deploy hosting or edit Google Play or AdMob. The existing Firebase project is `boyoapp`, hosting target `boyoapps`. Existing independent product sites remain authoritative; the catalog has direct links, not duplicate product websites. PowerWave and Duct Tape Protocol get full EN/FR product pages, Ti Pwen Ti Kwa gets a clearly pending pre-release page/notice, Solar Merge and NeXT Up existing pages are enhanced. Wovia, Media Relay and Kalkil have direct external cards only. Kalkil is ad-free. Receet Pro is subscription-based; no new monetization is proposed.

The images are genuine app icons, official Google Play screenshots and original source asset illustrations. The official listing thumbnails are displayed at native sizes rather than upscaled. Ti Pwen screenshots are test-build artwork from the developer's release folder, not proof of publication. Privacy pages for released apps remain at their existing verified public policy URLs.

## Release checklist

1. Review CI and merge only after approval.
2. From the project checkout, run `npm ci && npm run build && node scripts/check-app-portfolio.mjs`.
3. Deploy only when approved: `firebase deploy --project boyoapp --only hosting:boyoapps`.
4. Verify EN/FR pages and `https://boyoapps.web.app/app-ads.txt` live. The root file already contains the correct publisher line; do not duplicate it per app, or confuse it with a website's ads.txt.
5. After verifying the published pages, update only relevant Play developer website entries to point to the actual product pages. AdMob crawls the developer website's domain root; do not change existing independent websites unnecessarily. Keep each app's actual data-safety declaration and privacy policy accurate. No ad SDK is added to Ti Pwen or Kalkil by this website change, and Ti Pwen's privacy notice must be revised before adding ads, analytics or a public online service.
