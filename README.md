# Portfolio of Karthik Thanikonda

My personal website: projects, skills, education, certificates and contact. Built with React, Vite and Tailwind CSS. Each page is turned into plain HTML when the site is built, so it loads fast and search engines can read it.

## Run it

You need [Node.js](https://nodejs.org) 20.19 or newer. On Windows, double-click `Start_Portfolio.bat`. On any system:

```
npm install
npm run dev
```

`npm run build` writes the finished site to `dist`. `npm run preview` shows that version.

## Change the content

| To change | Edit |
| --- | --- |
| Name, email, links, introduction | `src/data/profile.js` |
| Projects | `src/data/projects.js`, pictures in `public/images/projects` |
| Skills and coursework | `src/data/skills.js` |
| Education and timeline | `src/data/education.js` |
| Certificates and badge | `src/data/certificates.js` |
| Internship and hackathons | `src/data/experience.js` |
| Resume | Replace `public/resume/Karthik_Thanikonda_Resume.pdf` |
| Colours | The variables at the top of `src/styles/index.css` |

A certificate needs `name.pdf` in `public/certificates`, and `name.webp` and `name-480.webp` (480 pixels wide) in `public/images/certificates`.

## Publish it

No environment variables are required.

**GitHub Pages.** Name the repository `karthiithanikonda.github.io`, choose **Settings > Pages > Source: GitHub Actions**, and push to `main`. The workflow in `.github/workflows` builds and publishes the site at https://karthiithanikonda.github.io/.

**Vercel.** Choose **Add New > Project**, import the repository and press **Deploy**. Vercel finds the settings by itself.

**Netlify.** Import the repository with build command `npm run build` and publish directory `dist`.

| Variable | When it is needed |
| --- | --- |
| `SITE_URL` | The site has another address, for example `https://karthik.dev`. It is used for search engines and link previews. Vercel's own address is found automatically |
| `BASE_PATH` | The site is in a subfolder, for example `/portfolio/` |

**Own domain.** Add it in the Pages, Vercel or Netlify settings, create the DNS record they show, and set `SITE_URL` to the new address.

## Structure

```
public/      pictures, certificates, resume, icons
scripts/     turns the built app into one HTML file for each page
src/
  components/  header, footer, cards, diagram
  sections/    the parts of the home page
  pages/       home, project page, not found
  data/        all texts
  hooks/ utils/ styles/ assets/
```

Icons: [Lucide](https://lucide.dev) and [Simple Icons](https://simpleicons.org). Font: Manrope, SIL Open Font License.
