# Happy Birthday 🎂

An interactive birthday website built from three experiences: a React birthday homepage, a 3D cake celebration, and a standalone mini birthday story. It includes letters, a scrapbook, personal photos, music, and playful interactions.

<p align="center">
  <img src="public/deskBanner.png" alt="Happy Birthday scrapbook preview" width="100%" />
</p>

## Experiences

| Experience | What it includes | Local route |
| --- | --- | --- |
| Birthday homepage | Animated welcome, passcode screen, personal letter, love notes, and scrapbook | `/` |
| 3D cake | A Three.js cake, birthday song, countdown, candle blowing, confetti, and celebration message | `/cake/index.html` |
| Mini birthday story | A separate animated birthday greeting with memories and a closing page | `/HappyBirthdayGF/index.html` |

The homepage's **Celebrate** button opens the cake. The cake's final **Click here..💕** button opens the mini birthday story.

## Run locally

You need [Node.js](https://nodejs.org/) and npm.

```bash
git clone https://github.com/whitehat-tushar/Happy-Birthday.git
cd Happy-Birthday
npm install
npm run dev
```

Open the local URL printed by Vite. The cake and mini story are available at the routes in the table above.

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Personalize it

- **Main birthday content:** edit `src/data/siteData.js` for names, dates, letters, memories, timeline entries, reasons, and wishes.
- **Homepage portrait and artwork:** replace the referenced files in `src/assets/` or update their imports.
- **Scrapbook media:** replace the photos and media in `public/` and update the matching paths in `src/data/siteData.js` or `src/pages/Scrapbook.jsx`.
- **Cake experience:** edit `cake/` for the 3D scene and cake page.
- **Mini birthday story:** edit the HTML, CSS, and JavaScript in `public/HappyBirthdayGF/`.

Before publishing your own version, replace the included personal photos, voice note, and birthday messages with content you have permission to share. Keep asset paths in the code in sync with any renamed files.

## Project structure

```text
src/                       React homepage, letters, and scrapbook
  components/              Reusable page components
  data/siteData.js         Main personalization data
  pages/                   Homepage and scrapbook routes
cake/                      Three.js cake experience
public/HappyBirthdayGF/    Standalone mini birthday story
public/                     Static images, audio, video, and stickers
```

## Built with

React · Vite · Three.js · Tailwind CSS · JavaScript · HTML · CSS

## Credits and licenses

This repository combines and adapts three projects:

- Main birthday website: [Munna-Scriptz/Happy-Birthday](https://github.com/Munna-Scriptz/Happy-Birthday)
- 3D cake experience: [VIDAKHOSHPEY22/3D-Birthday-Cake](https://github.com/VIDAKHOSHPEY22/3D-Birthday-Cake). Its MIT license is preserved in [`cake/LICENSE`](cake/LICENSE).
- Mini birthday story: [nikitayadav19/HappyBirthdayGF](https://github.com/nikitayadav19/HappyBirthdayGF)

The imported projects' authors retain credit for their original work. Review the license terms of each source before reusing or redistributing its code or assets.

## Contributing

Suggestions and improvements are welcome. Open an issue to discuss an idea or submit a pull request with a clear description of the change.
