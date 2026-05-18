# Helm — Ship's Wheel logo package
Production-ready SVGs · cyan→amber gradient · italic Instrument Serif wordmark

## The mark
A modern geometric ship's wheel: 8 spokes radiating from a hub, an outer
ring, 8 teardrop handles around the rim. Now semantically perfect for the
name "Helm" — you literally steer with this.

## Contents
- mark/        the wheel only, dark / light / mono variants
- wordmark/    "helm." italic Instrument Serif wordmark
- lockup/      wheel + "helm.", horizontal
- favicon/     16 / 32 / 180 / 512 (rounded-square dark background)

## Drop-in for the React app
1. Copy this folder to  leap_frontend/public/helm-logo/
2. In  public/index.html  replace the favicon line:

   <link rel="icon" type="image/svg+xml" href="%PUBLIC_URL%/helm-logo/favicon/favicon.svg" />
   <link rel="apple-touch-icon" href="%PUBLIC_URL%/helm-logo/favicon/apple-touch-icon.svg" />
   <title>helm. · Today's signal</title>

3. Use the lockup in your masthead:
   <img src="/helm-logo/lockup/helm-lockup-dark.svg" alt="helm." height="36" />

## Fonts required at render
- Instrument Serif (italic) — wordmark
Already loaded via Google Fonts in your project.

## Color
- Cyan  #5eead4 (dark) · #0a8a6b (light)
- Amber #fbbf24 (dark) · #b8530a (light)
- Favicon background  #050810

## License
Your project — use freely.
