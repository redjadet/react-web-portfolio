# Portfolio asset provenance

App screenshots reviewed on 2026-10-20; CV PDFs refreshed on 2026-11-30 from the owner-supplied files dated 2026-11-26. These are supplied assets, copied without editing. Screenshots illustrate the app UI; dated test runs provide execution evidence separately.

## App screenshots

Screenshots were re-encoded as WebP (quality 80–82) for page weight. Pixel content is unchanged from the sources below, except where noted. They illustrate the app UI; dated test runs provide execution evidence separately.

| Site asset | Source | Scope |
| --- | --- | --- |
| [`public/projects/flutter-social-feed.webp`](../public/projects/flutter-social-feed.webp) | Captured 2026-12-14 from the [live Flutter demo](https://redjadet.github.io/flutter_bloc_app/) at 390 × 844 (2× DPR): Feature demos → Social feed demo. Release web build, no debug banner. | 780 × 1688; simulated, credential-free social feed. The repository also ships a debug-build capture at `apps/mobile/assets/screenshots/social_feed.png`. |
| [`public/projects/apple-feed.webp`](../public/projects/apple-feed.webp) | [Apple feed screenshot](https://github.com/redjadet/super_demo_ios/blob/e9d65eef2a996ef82a176db09bb7a16b8e100c7a/docs/screenshots/iphone/feed-light.png), downscaled from 1206 × 2622. | 640 × 1391; iPhone reviewer feed fixture and bookmark actions. |
| [`public/projects/android-feed.webp`](../public/projects/android-feed.webp) | [Android feed screenshot](https://github.com/redjadet/super_demo_android/blob/78940311bfb1ac1c8b3048dc37e6e1efe73392f5/docs/screenshots/android/feed.png), downscaled from 1080 × 2400. | 640 × 1422; cached feed posts and offline state. |
| [`public/projects/react-site.webp`](../public/projects/react-site.webp) | Captured from this site at 390 × 844 in Chromium. | 640 × 1385; mobile hero. |

The live demo has no deep link to the social feed (`/#/social-feed-demo` falls back to the counter home), so the card shows the in-demo path instead.

## CV downloads

The owner identified the external drive root as the source of the current PDFs:

| Supplied file | Public download | Pages | Bytes |
| --- | --- | --- | --- |
| `ilker Sevim Resume(CV) Flutter - Optimized.pdf` | [`ilker-sevim-flutter.pdf`](../public/cv/ilker-sevim-flutter.pdf) | 3 | 1,984,198 |
| `ilker Sevim Resume(CV) iOS - Optimized.pdf` | [`ilker-sevim-ios.pdf`](../public/cv/ilker-sevim-ios.pdf) | 3 | 1,984,019 |

Public-content review: all six pages were rendered and visually inspected. The PDFs contain professional contact details, including a phone number, education results and certificate/license identifiers as supplied. No street address, birth date, government identity document, credential, embedded attachment or automatic JavaScript action was found. Neither file is encrypted. Both documents rendered legibly without clipped text.

Both download URLs were checked in the production preview on 2026-11-30. Both returned `200 application/pdf`; the downloaded bytes matched the supplied originals, public assets and production build:

```text
82fc10fbe2202e4bcc1b35f1c5096416a24c0d5b1caa6a7f25d9bcfffa1820a6  public/cv/ilker-sevim-flutter.pdf
8bd872a0c9792309f88ac87ce878656961628337630e2875e95bf89dae4bdc69  public/cv/ilker-sevim-ios.pdf
```

The site copy follows the owner's requested career distinctions: 1.5 years of commercial Flutter work and a separate 3 years of personal development; professional Swift/UIKit/Objective-C work; portfolio Swift Concurrency; personal Android and React projects. WebRTC and audio/video experience is an owner-provided career fact. The PDFs were not rewritten to add or change those statements.

## Sharing image and website captures

[`scripts/og.html`](../scripts/og.html) is the source for the 1200 × 630 [`public/og.png`](../public/og.png). It was rendered in Chromium at that viewport size. The image uses the same Flutter-first identity, work preference and platform scope as the English page.

The [validation record](validation/2026-10-20-flutter-first.md) contains current website captures, separate from the supplied mobile app screenshots.
