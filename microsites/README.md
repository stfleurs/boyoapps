# Independent Boyo Apps microsites

Four independently deployed static websites with shared project **boyoapp**, separate hosting targets and no database or runtime functions:

- powerwave: https://powerwave.boyoapps.com/ (Firebase alias: https://boyoapps-powerwave.web.app/) — target `micro-powerwave`
- duct-tape-protocol: https://ducttape.boyoapps.com/ (Firebase alias: https://boyoapps-duct-tape.web.app/) — target `micro-duct-tape`
- next-up: https://nextup.boyoapps.com/ (Firebase alias: https://boyoapps-next-up.web.app/) — target `micro-next-up`
- ti-pwen-ti-kwa: https://tipwentikwa.boyoapps.com/ (Firebase alias: https://boyoapps-ti-pwen.web.app/) — target `micro-ti-pwen`

Each website has its own root page, French page, original assets, SEO canonical/alternates, sitemap, robots, support and actual privacy policy. PowerWave and Duct Tape have their publisher authorization file at their own root. Ti Pwen now also has the same publisher authorization file and updated English/French privacy disclosures for its planned Android 2.1 AdMob release; no install CTA or claimed public online multiplayer service while pre-release. NeXT Up has no current ad SDK or app-ads.txt.

## Test

```sh
node microsites/check.mjs
```

CI installs browser tooling independently and tests the real sites at 320, 390 and 1280px. Screenshots are CI artifacts. These sites have no npm/runtime dependency and do not require a Next build.

## Deploy, only after review

From the repository checkout:

```sh
cd microsites
firebase deploy --project boyoapp --config firebase.json --only hosting:micro-powerwave,hosting:micro-duct-tape,hosting:micro-next-up,hosting:micro-ti-pwen
```

The dedicated local .firebaserc maps only these four targets to their reserved Hosting sites. The parent .firebaserc, its existing `boyoapps` target and production Root app-ads.txt remain unchanged. Verify app marketing roots and legal URLs, sitemap and app-ads.txt on ad-supported sites before proceeding.

**Catalog sequence:** deploy and verify all independent sites first, then build and deploy the root portfolio if approved. Catalog now sends users to the standalone localized URLs; preserved case pages declare those sites as canonical, and are omitted from the root sitemap to avoid competing canonical copies. Nothing changes the independent domain of Solar Merge or any other existing site.

After a custom domain purchase, update each site's canonical/alternate/OG/sitemap/robots values at the same time as the corresponding root portfolio targets, preserve redirects and verify the app-ads.txt root. Do not edit Play developer website fields until actual sites have been verified live and the owner approves each relevant change.
