# Altima install guide

A step-by-step 3D guide for one car: a 2025 Nissan Altima SR, all-wheel drive, 2.5 L, with the factory 8-inch radio. First a Joying JY-UTS23N12 13.3-inch screen, later one Joying four-camera kit. It is a plain static web site.

Open it here: https://thetotaladdiction-arch.github.io/altima-visual-walkthrough/

- **What to buy**: two products, the tools, and the questions for the seller.
- **Get ready**, **Fit the screen**, **Add the cameras**: three jobs. Every lesson has five short lines. Each line has a moving 3D picture you can turn and zoom, and a voice.
- **More**: all steps on one page, tools, drawings, a PDF of the whole guide, help when something goes wrong, and how to put the old radio back.

The 3D pictures are drawings, not photos, and do not prove that a part fits. A line that says "Confirm on your car" needs a look at the real car or part first. Five camera lessons say "wait for Joying": until Joying has answered, drill and cut nothing.

GitHub Pages serves the `main` branch. A push to `main` goes live in a few minutes.

## Files

- `index.html`, `app.css`, `app.js`: the pages and the player
- `content.js`: all text, made from one master text together with `narration.json` and `voice/lines.json`
- `studio.js`, `models/`, `vendor/`: the 3D scenes
- `voice/`: the spoken lines and their times
- `posters/`, `art/`, `*.svg`: still pictures and drawings
- `Altima-Install-Guide.pdf`, `Paper-Screen.pdf`: files to print

Before you change anything, read `AGENTS.md`.
