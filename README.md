[README.md](https://github.com/user-attachments/files/35889843/README.md)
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

### Still to fill in

These spots are marked as drafts in the panels:

- **Education:** degree, university and years.
- **Testimonials:** three quote slots (quote, name, role).
- **Case studies:** your role, process and results for Medicare, NeduAI and ProHR.

## Customising the city (js/app.js)

- **Sections in 3D:** each place is built in its own commented block (`// EXPERIENCE`, `// EDUCATION`, `// SKILLS`, …) using helpers such as `bld()` (building), `house()`, `tree()`, `lamp()` and `bench()`.
- **Live lighting:** the `KF` keyframe table sets the sky, light colour and window glow for each hour. `dhakaHour()` reads the time in `Asia/Dhaka`; change the `timeZone` there to follow another city.
- **Traffic:** about 34 cars and buses drive the street grid (see `/* traffic */`).
- **Camera:** `flyTo()` controls the overview framing and the zoom into each section.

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
