# ആർദ്ര & ആദിത്യൻ

The original Amorette invitation layout and botanical card serve the bride’s and groom’s invitations in Malayalam.

| Invitation | Full site | Digital card | Directions |
| --- | --- | --- | --- |
| Bride | `/` and `/bride` | `/card` and `/bride/card` | Bride’s home |
| Groom | `/groom` | `/groom/card` | Bride’s home and Royal Avenue Auditorium |

Each full invitation links to its digital card and the other side in the footer. The earlier editorial draft is available at `/editorial-preview`.

## Run locally

Requires Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

## Update wedding details

Edit `app/invitations.ts` for the invitation text, dates, family details, or venue links. The two invitation routes use `reference/amorette.html` and its existing animation runtime. `app/invitation-document.ts` supplies the same content to both the captured HTML and the runtime. The countdown uses the beginning of the ceremony window, 10:00 am IST on 27 December 2026.

The original digital card layout lives in `app/card` and is shared by both sides. When details change, capture each card article at its desktop size and replace the matching 900 × 1260 JPEG in `public/wedding/`. `public/card/invite-preview.jpg` is the legacy URL for the bride’s JPEG. Set `NEXT_PUBLIC_SITE_URL` to the public origin at build time for absolute social preview URLs. On Vercel the project’s production URL is used if the variable is omitted.

## Illustrations and fonts

The built-in image generation tool recreated five illustrations in the original sepia style using the three provided photographs. Both invitations use the same illustration files in `public/wedding/illustrations/`. The floral border on the digital card is the original artwork in `public/card/botanical-corner.webp`.

Gayathri is used for Malayalam headings and Manjari for body text. The corresponding Open Font Licenses are in `public/wedding/fonts/`. [Gayathri](https://smc.org.in/en/fonts/gayathri/), [Manjari](https://smc.org.in/fonts/manjari/)

<details>
<summary>Generation prompt</summary>

> Make one replacement illustration for the existing wedding website. References 1–3 are photographs of the exact current couple whose facial identity, facial hair, hairstyles, warm smiles and skin tones must be the recognizable subject. Reference 4 is the old site's five illustrations, for style and composition only. Do not depict the people from reference 4. Match the original website's restrained warm neutral sepia, fine vintage graphite and watercolor engraved-photo texture, and soft feathered fade into true transparent alpha around the vignette for overlay on aged ivory paper. Keep enough transparent canvas margin at each edge, crop like the corresponding vignette. No background rectangle, no paper tint baked behind it, no text or ornamental frame. One illustration only.

The five composition prompts specified a standing portrait with a bouquet, the couple seated by a window, the couple with an open photo album, the couple at a tea table, and the couple under an umbrella.

</details>

## Checks

```sh
npm run lint
npm run typecheck
npm run build
```

## Editorial draft image credits

- Cover portrait by Denisa-Elena Ficau. [Unsplash](https://unsplash.com/photos/newlyweds-holding-hands-in-a-garden-at-sunset-inN_Iz6mrwY)
- Story photo by Jaakko Perälä. [Unsplash](https://unsplash.com/photos/a-bride-and-groom-walking-down-a-dirt-road-jcJc5cpD8XE)
- Garden by Stefano Aliverti. [Pexels](https://www.pexels.com/photo/scenic-view-of-lenno-villa-garden-in-italy-32380684/)
- Jasmine illustration from Louisa Anne Meredith’s 1836 *The Romance of Nature*. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:TheRomanceOfNature_0154.jpg)
