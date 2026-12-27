# Final report

27 December 2026. Tested on the production build with Chrome on Linux.

## Test results

| Check | Result |
| --- | --- |
| Functional and layout checks | All passed, on the home page and all 10 project pages |
| Widths 360, 390, 430, 768, 1024, 1366, 1440 and 1920 | No sideways scrolling, no element outside the screen |
| Accessibility scan with axe, WCAG 2.1 AA, dark and light | No violations |
| Browser console | No errors |
| Lighthouse, home page, phone | Performance 100, Accessibility 100, Best Practices 100, SEO 100 |
| Lighthouse, home page, desktop | 100, 100, 100, 100 |
| Lighthouse, Deepfake Detection page, phone | 100, 100, 100, 100 |

Lighthouse ran against a local server. Scores on the real address can be lower.

## Finished and tested

Navigation with active section, phone menu, dark and light theme, project filters, 10 project pages, resume download, 17 certificates with viewer and PDF, contact form, copy address, back to top, page not found, link previews, sitemap and robots.txt.

## How the contact form works

There is no server. The form checks the fields and opens the visitor's email app with the message filled in, or Gmail. It never says that a message was sent.

## Projects

- **Shown with code:** the 8 public repositories.
- **Hire-Hub:** only the hackathon slides were found, so it is marked as a concept without code.
- **Face Detection:** the code was found on the laptop, but it is not on GitHub.
- **Fare Finder:** no code or slides were found, so it is left out.
- **Opportunities-Hub:** shown as OpportUnity, its name on GitHub. The current version has no Node.js server.

## Not finished

- The site is not published.
- It was not tested on a real iPhone, in Safari or in Firefox.
- HackerRank Java (Basic) has no certificate file or link.
- The resume says August 2028 as expected graduation, and the website says May 2028.
- There are no placeholders on the website.
