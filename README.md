[README.md](https://github.com/user-attachments/files/36005149/README.md)
# Taiful Haque Anan — 3D City Portfolio

An interactive portfolio for **Taiful Haque Anan, UI/UX Designer**, built as a small low-poly 3D city. Every block in the city is a section of the portfolio: click a building (or use the top menu) and the camera glides there while the content slides in.

The city lighting follows the **live time in Dhaka**: sunrise, midday, golden sunset and a night city with glowing windows, street lamps and car headlights.

## Sections (places in the city)

| Section | Place in the city | URL |
|---|---|---|
| Welcome | Central Park, with a pond and a wind turbine | `#home` |
| About me | Maple Street homes | `#about` |
| Experience | Career Avenue, with three glass corporate towers | `#experience` |
| Education | The University | `#education` |
| Case studies | Downtown | `#work` |
| ↳ Medicare | City hospital with a helipad | `#medicare` |
| ↳ NeduAI | Nedu academy | `#nedu` |
| ↳ ProHR | ProHR offices | `#prohr` |
| Skills | Turf football field | `#skills` |
| Testimonials | Community square, with a "Kind words" board | `#testimonials` |
| Contact | Corner café and market | `#contact` |

## Project structure

```
taiful-portfolio-city/
├── index.html        # page markup: header, intro card, panel, clock
├── images/           # case study covers and thumbnails (WebP + JPG fallback)
├── css/
│   └── style.css     # all styles (light UI, panels, labels, tilt-shift blur)
└── js/
    ├── content.js    # ✏️ all text, links and sections (edit this one)
    └── app.js        # panels, navigation, 3D city, traffic, live lighting
```

There's no build step and nothing to install. Three.js r128 loads from cdnjs, and the fonts (Outfit and DM Sans) load from Google Fonts.

## Run it locally

Opening `index.html` directly in a browser works. A small local server is closer to how GitHub Pages serves the site:

```bash
# any one of these, from the project folder
npx serve .
python3 -m http.server 8000
```

Then open http://localhost:8000 (or the address `serve` prints).

## Deploy to GitHub Pages

1. Create a new repository on GitHub, for example `taiful-portfolio`.
2. Push this folder:
   ```bash
   git init
   git add .
   git commit -m "3D city portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/taiful-portfolio.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. After a minute the site is live at `https://<your-username>.github.io/taiful-portfolio/`.

To use your own domain (for example `taifulanan.com`), add it under **Settings → Pages → Custom domain** and point your DNS to GitHub Pages.

## Editing content

All the text lives in **`js/content.js`**:

- `LINKS`: Behance, LinkedIn, Dribbble, résumé PDF and email.
- `Z`: one entry per section. Change `label` (the floating map label), `crumb` (the small panel heading) and `html` (the panel content).

### Adding project images

Put images in `images/` and reference them from `js/content.js`. For example, MediCare uses:

- `medicare-cover.webp` / `.jpg`: a 1200×800 cover at the top of the case study panel.
- `medicare-thumb.webp` / `.jpg`: a 240×240 thumbnail on the project card.

Each image is served as WebP with a JPG fallback through `<picture>`. Copy the MediCare markup to add covers for NeduAI and ProHR.

### Still to fill in

These spots are marked as drafts in the panels:

- **Testimonials:** three quote slots (quote, name, role).
- **Case studies:** your role, process and results for NeduAI and ProHR, and the timeline and results for MediCare.

## Customising the city (js/app.js)

- **Sections in 3D:** each place is built in its own commented block (`// EXPERIENCE`, `// EDUCATION`, `// SKILLS`, …) using helpers such as `bld()` (building), `house()`, `tree()`, `lamp()` and `bench()`.
- **Noir style:** `noirPass()` mutes every material toward cool greys, and the `NOIR_*` colours set the sky, haze and moonlight.
- **Weather:** the `WX` table sets cloud, rain, snow and dimming for each weather type, and `stepWeather()` animates the particles and snow cover.
- **Time-of-day presets:** the `#tod` buttons in `index.html` set the preview hours (`data-h`).
- **Live lighting:** the `KF` keyframe table sets the sky, light colour and window glow for each hour. `dhakaHour()` reads the time in `Asia/Dhaka`; change the `timeZone` there to follow another city.
- **Traffic:** about 34 cars and buses drive the street grid (see `/* traffic */`).
- **Camera:** `flyTo()` controls the overview framing and the zoom into each section.

## Weather

The **Theme** item at the end of the top menu holds two pickers (on tablets and phones they sit at the bottom of the Menu list):

- **Time of day:** Live (the real Dhaka time), Morning, Midday, Afternoon, Sunset, Night, Midnight and Dawn. At **Midnight** the city sleeps: every window goes dark, the traffic leaves the streets, and only the street lamps stay on. The live mode does the same from about midnight to 4:30 AM Dhaka time. The clock in the bottom-left corner always shows the real Dhaka time and says "Previewing …" while another time is shown.
- **City style:** Classic (the sunny toy city) or Noir: a dark, gloomy city with cold moonlight, heavy haze, muted colours, lit windows and street lamps, and searchlights sweeping the sky. Noir pairs well with Rain.
- **Weather:** Clear, Cloudy, Rain and Snow. It combines with the live Dhaka time, so a rainy night or a snowy sunset both work.

| Weather | What changes |
|---|---|
| Clear | Normal sunny lighting |
| Cloudy | Softer, greyer light and drifting cloud shadows across the city |
| Rain | Darker sky, falling rain, wet dark roads, headlights on, some windows lit |
| Snow | Falling snowflakes, and grass, trees, rooftops and pavements turn white |

The visitor's choice is remembered in their browser. To change the default, edit `wxKey` in `js/app.js`.

## Responsive design

The site adapts to every screen, from small phones to large desktops:

| Screen | Layout |
|---|---|
| Large desktop (1600px and up) | Bigger intro card and panel |
| Desktop | Full top menu, intro card on the left, side panel on the right |
| Tablet and small laptop (1180px and below) | The top menu collapses into a **Menu** button; the intro card can be hidden |
| Phone, portrait (700px and below) | Intro card at the bottom, clock under the header, sections open as a **bottom sheet** |
| Phone, landscape | Compact intro card on the left; sections open as a narrow side panel |

- **Camera fits the free space:** the city is framed in whatever part of the screen isn't covered by the intro card or panel, and re-fits when the screen rotates or resizes.
- **Touch and mouse:** drag to move around the city, pinch (or scroll) to zoom, tap or click a block to open it.
- **Safe areas:** notches and home indicators on iPhones and Android phones are respected.
- **Performance:** on small screens the renderer uses a lower pixel ratio and a smaller shadow map.

## Accessibility and performance

- Every place has a real button label, and the whole site works from the keyboard (Tab, Enter, Esc to close a panel).
- With *Reduce motion* turned on, the camera jumps instead of gliding and the animations stop.
- If WebGL isn't available, visitors get a simple list of section buttons and all the content still opens.
- Trees and road markings use instanced meshes to keep the scene light.

---

Designed by Taiful Haque Anan · [Behance](https://www.behance.net/anantaiful) · [LinkedIn](https://www.linkedin.com/in/taifulanan/) · [Dribbble](https://dribbble.com/taifanan)
