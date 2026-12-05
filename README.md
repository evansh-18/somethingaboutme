# Devansh Indoriya

A single-page portfolio. The hero, Rajasthan, Waves, Bengaluru, Tresra, and Horizon play as one fixed page, and a closing chapter ends the story.

## Run it

```bash
npm install
npm run dev
```

The dev server listens on [http://127.0.0.1:43123](http://127.0.0.1:43123).

```bash
npm run build
npm start
```

`npm start` serves the production build on the same port.

## Scroll

The page is one fixed stage. Document scroll drives it, but the stage itself does not travel.

Between chapters the gradient changes colour in place, blended in OKLab so the shift stays clean. The current chapter fades, blurs, and settles back while the next one fades in. There is no sliding band and no seam.

Each story chapter holds, then its beats appear one at a time above the big word. The type is large, a stroked numeral sits behind it, and a line drawing draws itself in the open centre. A rail of the chapter’s steps marks which one is showing. Each beat fades out before the next fades in.

On a fine pointer the peacock feather is the cursor. The feather sits on the pointer and a ring trails it, growing over links. It takes the ink of the chapter on screen. Touch screens and reduced motion keep the system cursor.

The last chapter is the close: an email, LinkedIn, GitHub, and X, then a footer with the chapters and a way back to the top. Those links live in `lib/contact.ts`.

Huge words use Michroma. Everything else uses Outfit. The portrait is `public/devansh-cutout.png`. The right-side plates and bottom edges are the SVG files in `public/`. The feather is `public/feather.png`, masked into the current ink.

## Chapters

Story, Tresra, and Contact in the header jump to Rajasthan, Tresra, and the closing page.
