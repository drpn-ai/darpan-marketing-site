# Link-preview card

`og-card.html` is the source of `public/og-card-v2.png`, the `og:image` / `twitter:image` that
LinkedIn, Slack and X show for drpn.ai links. It is 1200×630 and rendered at 2× (2400×1260, full
RGB). Render at 2× and never palette-quantise it: LinkedIn shows the card on high-DPI screens, and a
1× or 256-colour PNG goes soft there.

Fonts load from `node_modules/@fontsource`, so run `npm install` first. Render from this folder:

    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars \
      --allow-file-access-from-files --force-device-scale-factor=2 --window-size=1200,630 \
      --screenshot=../../public/og-card-vN.png file://$PWD/og-card.html

Every changed card gets a new file name (`og-card-v3.png`, …) and the new URL in
`src/routes/__root.tsx` and `src/routes/index.tsx`. LinkedIn caches images by URL, so it keeps
showing an old card that was overwritten under the same name. Then refresh the preview in
LinkedIn's Post Inspector.
