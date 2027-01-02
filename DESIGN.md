---
name: 1Heart
description: The artist's sketchbook of a horror point-and-click adventure.
colors:
  charcoal: "#0d0d0e"
  chalk: "#e8e8e6"
  chalk-dim: "#bdbdb9"
  blood: "#ff3b30"
  ink: "#151515"
  tape: "rgba(190, 184, 160, 0.72)"
typography:
  display:
    fontFamily: "Reenie Beanie, cursive"
    fontSize: "clamp(4rem, 8vw, 6rem)"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Reenie Beanie, cursive"
    fontSize: "2.5rem"
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "1.75rem"
    fontWeight: 700
    lineHeight: 1.3
  lead:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "1.0625rem"
    fontWeight: 700
rounded:
  sketch: "255px 14px 225px 14px / 14px 225px 14px 255px"
  torn: "18px 6px 22px 4px"
  round: "50%"
spacing:
  xs: "0.75rem"
  sm: "1.5rem"
  md: "2rem"
  lg: "2.5rem"
components:
  button:
    backgroundColor: "rgba(13, 13, 14, 0.7)"
    textColor: "{colors.chalk}"
    typography: "{typography.label}"
    rounded: "{rounded.sketch}"
    padding: "0.5rem 1.25rem"
    height: "48px"
  button-hover:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.ink}"
  nav-link:
    textColor: "{colors.chalk}"
    typography: "{typography.headline}"
    height: "48px"
  nav-link-hover:
    textColor: "{colors.blood}"
  print:
    backgroundColor: "{colors.chalk}"
    textColor: "{colors.ink}"
    padding: "10px 10px 0"
  pasted-page:
    backgroundColor: "rgba(13, 13, 14, 0.88)"
    textColor: "{colors.chalk}"
    rounded: "{rounded.torn}"
    padding: "2.5rem 1.5rem 3rem"
---

# Design System: 1Heart

## Overview

**Creative North Star: "The Artist's Sketchbook"**

The page is the sketchbook in which 1Heart was made. Charcoal paper, chalk marks and one blood red carry the whole surface; screenshots become prints taped to the page, and notes are written beside them by hand. The dark painted forest closes the book. The purpose is to remember the game and who made it, so the authors' names are written as prominently as the notes about the game.

The mood is handmade, quiet and uneasy. It is not gory or overly scary, and it is not clean or corporate. It refuses the trailer hero followed by a screenshot grid: prints overlap, tilt and leave uneven space, and drawings bleed off the page.

**Key Characteristics:**
- Charcoal ground, chalk text, blood red used as a pen mark.
- White-bordered prints with tape, slight rotation and a deep drop shadow.
- Reenie Beanie for handwriting, Alegreya for reading.
- Hand-drawn outlines and irregular corners in place of uniform rounding.
- Art fades into the page with masks and gradients, without hard frames.

## Colors

A near monochrome drawing with a single red pen.

### Primary
- **Blood** (#ff3b30): the author credit, hand-drawn rings around details, nav hover, focus outline, text selection, and the game name in the footer. The red dripping logo is a raster asset (`1Heart.png`) and is not redrawn in this token.

### Neutral
- **Charcoal** (#0d0d0e): page ground and browser theme color; also the translucent fill behind buttons and the pasted page.
- **Chalk** (#e8e8e6): text, headings, button outlines and print paper.
- **Dim Chalk** (#bdbdb9): signature and footer.
- **Ink** (#151515): writing on chalk paper and on filled buttons.
- **Tape** (rgba(190, 184, 160, 0.72)): the strip holding a print.

### Named Rules
**The Red Pen Rule.** Blood red is something a hand added to the page: a credit, a circle, an underline, a focus mark. It never fills a button or a section.

## Typography

**Display Font:** Reenie Beanie (with cursive)
**Body Font:** Alegreya (with Georgia, serif)

A thin, hurried pen hand against a literary serif. Both fonts are self-hosted in `assets/fonts`.

### Hierarchy
- **Display** (400, clamp(4rem, 8vw, 6rem), 1): section names, written in lowercase in the source ("sketches", "us").
- **Headline** (400, 2.5rem, 1): nav, author credit and side notes. Print captions step down to 2rem, viewer captions to 2.25rem, the authors' names step up to 3rem.
- **Title** (700, 1.75rem, 1.3, balanced): the one greeting heading.
- **Lead** (400, 1.5rem, 1.5, max 24ch): the pitch; 1.3125rem at 1100px and below.
- **Body** (400, 1.125rem, 1.6): reading text, inside a column of at most 38rem.
- **Label** (700, 1.0625rem): button text.

### Named Rules
**The Two Hands Rule.** Anything written on the page (headings, captions, notes, nav, names) is Reenie Beanie; anything read or pressed (paragraphs, buttons, footer) is Alegreya.

## Layout

The opening spread is a full-height flex row (at least 640px or 100svh). The drawing occupies the right side from 28% and fades in from its left edge; a left column of at most 30rem holds logo, pitch, credit, store buttons and nav, offset by clamp(1.25rem, 5vw, 5rem). One taped print sits at the lower right.

Sketches sit in a 12-column grid, at most 76rem wide, with 4rem row and 2.5rem column gaps. Prints take deliberately unequal spans (10, 7, 5, 6) and vertical offsets, and two of them overlap. Section padding is generous (7rem above, 8rem below).

The closing spread pastes a centred column (38rem) over the forest painting, with 7rem padding above (the top fade hides part of it) and 5rem below.

At 1100px and below, the dimmed drawing fills the whole hero at full width, and logo and centred copy sit over it in one column (34rem); the taped print is hidden there. At 860px and below, prints become one column with 3rem gaps.

## Elevation & Depth

Depth is physical: paper lying on paper. Only prints cast shadows. Everything else separates by tone (translucent charcoal over art) and by masks that let drawings dissolve into the ground.

### Shadow Vocabulary
- **Print lift** (`box-shadow: 0 18px 40px rgba(0, 0, 0, .7)`): taped prints and framed screenshots.

### Named Rules
**The Paper Only Rule.** A shadow means a physical print. Buttons, text and the pasted page cast none.

## Shapes

Nothing is uniformly rounded. Prints and photos have square corners. Buttons use an uneven pen-drawn outline (2px chalk, sketch radius). The pasted page has four different small radii. The studio mark is a circle. Red rings are open, single-stroke SVG loops (3px, round caps, non-scaling) that overshoot like a real pen circle.

## Components

### Buttons
Outlined in chalk by hand, filled only when touched.
- **Shape:** sketch radius, 2px chalk border, at least 48px high.
- **Default:** translucent charcoal fill, chalk label text.
- **Hover:** chalk fill with ink text, 0.25s.
- **Focus:** 2px blood outline, 4px offset (shared by all interactive elements).

### Navigation
Handwritten words on the page, in a row with a 2.5rem gap. No bar and no background. Hover turns blood red with an underline; targets are at least 48px.

### Taped Prints
The signature object: chalk paper with a 10px border on top and sides, a handwritten caption as the bottom margin, and one tape strip whose position, width and angle vary between prints.
- **Resting:** tilted between -4deg and 1.4deg.
- **Hover and focus:** straightens and lifts 6px over 0.45s (the opening print only eases to -1deg).

### Noted Sketches
A print variant without paper backing: the photo keeps a 10px chalk frame, a red ring marks a detail, and the note sits outside on the page in chalk, left aligned and rotated -2.5deg. No tape.

### Pasted Page
A translucent charcoal sheet with torn-feeling corners, centred text, laid over the forest painting.

### Enlarged Print Viewer
A native dialog over a near-opaque charcoal backdrop (94%): the image on chalk paper with a handwritten caption, then Previous, Close and Next buttons. The caption is hidden visually when the screenshot already contains it. Arrow keys step through; without JavaScript each print is a plain link.

### Motion
One slow reveal (the drawing surfaces from darkness over 2.4s) and small paper movements, all on cubic-bezier(.16, 1, .3, 1). Reduced motion removes animation, transition and smooth scrolling.

## Do's and Don'ts

### Do:
- **Do** keep the red dripping 1Heart logo and the painted forest art.
- **Do** present screenshots as prints: chalk border, tape or a red ring, a handwritten note, a slight tilt.
- **Do** vary print sizes and offsets so the page reads as pasted by hand.
- **Do** fade large art into charcoal with masks or gradients.
- **Do** keep 48px targets and the blood focus outline.

### Don't:
- **Don't** make the page gory or overly scary.
- **Don't** make it clean or corporate: no uniform card grid, no pill buttons, no header bar.
- **Don't** add a second accent color or use blood as a large fill.
- **Don't** set paragraphs or button labels in the handwriting font.
- **Don't** invent reviews, ratings, download counts or press.
