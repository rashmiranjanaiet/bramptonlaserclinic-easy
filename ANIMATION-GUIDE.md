# Brampton Laser Clinic animation guide

Open the [homepage](http://localhost:3000/) and select **Lashes & brows**. Follow the **Microblading** link, scroll down and tap **View second image**.

Each number below follows the original list. Several effects work together on the same photograph or heading. The links assume the local server is running on port 3000.

## Photographs, text and scrolling

| Numbers | Where to look | What to try |
| --- | --- | --- |
| 1–6 | [Homepage](http://localhost:3000/) | Choose a concern. The portrait zooms into place as the treatment and links appear. |
| 7–10 | [Treatments](http://localhost:3000/treatments) and [Clinical Studies](http://localhost:3000/clinical-studies) | Hover a treatment to bounce the label and scale the image. Hover a research photo to flip it. |
| 11–12 | Homepage | Scroll past the finder to the research section. Headings, paragraphs and images reveal as they enter the screen. |
| 13–17 | [Visit the clinic](http://localhost:3000/#welcome) and [research topics](http://localhost:3000/clinical-studies#research-intro) | Scroll through the pinned desktop introduction. Scroll position controls the picture and page progress. Swipe the horizontal cards and let them snap into place. |
| 18–20 | Homepage | Scroll back and forth through Visit the clinic to advance and reverse the three-image sequence. The photos zoom as the introduction unfolds. |
| 21–24 | [Clinical Studies](http://localhost:3000/clinical-studies) and [Skin Typing](http://localhost:3000/clinical-studies/skin-typing) | Watch for stepped typewriter labels, the scrambled “Research library” label, split headings and a brief color glitch on the Skin Typing title. |
| 25–30 | [Motion Studio](http://localhost:3000/motion) | Use the effect selector to preview the individual type animations. |

## Mouse and 3D interactions

| Numbers | Where to look | What to try |
| --- | --- | --- |
| 31–35 | [Treatment cards](http://localhost:3000/treatments) | Move the mouse over a picture to see the halo, trailing dots, parallax and spotlight. Move near the booking button to see it follow the pointer. |
| 36–40 | Treatments | Press a photo to trigger a ring. Move across a card to reveal a magnified circle, a particle trail and an elastic cursor. |
| 41–42 | [Skin model](http://localhost:3000/treatments#technology) and [overview](http://localhost:3000/treatments/overview) | Drag to turn the skin model. At the bottom of Overview, move between service photos to move the 3D camera. |
| 43–45 | [Motion Studio](http://localhost:3000/motion#43) and [Dermaloca Facials](http://localhost:3000/dermaloca-facials) | Watch the animated host wave and turn toward the pointer. Move over the facial page to rotate the decorative product bottle. |
| 46 | [Microblading](http://localhost:3000/treatments/microblading) | Scroll to **View second image** and press it. Particles sampled from the picture scatter in depth. |
| 47–50 | [Overview](http://localhost:3000/treatments/overview) | Below the Women and Men guides, swipe or use the arrows. The photo surface changes shape as the camera moves through the rings and settles with a spring motion. |

## Backgrounds

| Numbers | Where to look | What to try |
| --- | --- | --- |
| 51–53 | [Motion Studio](http://localhost:3000/motion#51) and [Price List](http://localhost:3000/price-list) | Preview the particles and gradient in the studio. The faint aurora remains behind the Price List photo. |
| 54–57 | [Motion Studio](http://localhost:3000/motion#54) | Preview fluid, a starfield, digital rain and a moving grid. |
| 58–60 | [Motion Studio](http://localhost:3000/motion#58) | Preview waves, animated grain and a network of points. |

## Navigation and controls

For 61–70, follow links within the site in a browser that supports cross-document view transitions. Pasting an address directly skips the transition.

| Numbers | Where to look | What to try |
| --- | --- | --- |
| 61–64 | Main navigation | Open Treatments for a curtain, Dermaloca Facials for a liquid edge, Location for an expanding circle and Clinical Studies for a mask reveal. |
| 65–67 | Research and treatments | Open a research topic for a page turn, Testimonials for a crossfade and a treatment card for a shared image transition. PDF files open unchanged. |
| 68–70 | Gallery, Skin Rejuvenation and Home | Open Before & After from the research cards for a mosaic dissolve. Open Skin Rejuvenation from the menu for a glitch. Click the logo for a widescreen reveal. |
| 71–73 | Treatment and research cards | Click a filter to see a ripple. Hover a treatment photo to tilt it and a study card to flip it. |
| 74–76 | Header and [gallery](http://localhost:3000/clinical-studies/before-after) | Open the menu to see the directory slide in. Press Escape to close it. Toggle **Show topics** in the gallery. |
| 77–78 | Skin model and gallery | A loading placeholder appears while the model loads. The gallery count rises to 195 as it enters the screen. |
| 79–80 | Treatments | On desktop, drag a card to the consultation target. A confirmation appears. Follow the link to see the service preselected. The form only checks details locally. |

## Optical effects, movement and sound

| Numbers | Where to look | What to try |
| --- | --- | --- |
| 81–85 | Motion Studio and Overview | The GPU shader samples the original portrait. Watch for liquid movement and color separation on entry. Hover the overview guides for holographic reflections. |
| 86–87 | [Motion Studio](http://localhost:3000/motion#86) | Preview the smoke and flame effects. |
| 88–90 | Microblading, Motion Studio and Overview | Move over the main Microblading picture for water ripples. Preview the light sweep in Motion Studio. Change photos in the 3D tour to deform the mesh. |
| 91–95 | [Motion Studio](http://localhost:3000/motion#91) | Select an avatar preview. The host walks, runs, blinks and changes expression. Its eyes and head follow your pointer. No camera is used. |
| 96–97 | [Motion Studio](http://localhost:3000/motion#96) | Press **Play greeting**. Voice amplitude moves the mouth. A recorded full-body motion capture clip drives the dance after the greeting. |
| 98–99 | [Overview](http://localhost:3000/treatments/overview) | Focus the 3D picture near the bottom and use the left and right keys to steer the flythrough between services. Swipe on mobile. |
| 100 | [Motion Studio](http://localhost:3000/motion#100) | During the greeting, the character and lighting pulse with the audio. |
| 101 | [Microblading](http://localhost:3000/treatments/microblading), [Lash Lift](http://localhost:3000/treatments/lash-lift) and [Lash Extensions](http://localhost:3000/treatments/lash-extensions) | Switch pictures in either direction. The scattered photo particles come together to form the next image. |

The 3D and shader scenes need WebGL2. The site's reduced-motion mode disables autoplay and most animated effects. Touchscreens use taps and swipes for navigation. Hover and cursor effects require a mouse or trackpad. The avatar, product model and physical effects are stylized illustrations. The source media, research PDFs and gallery files remain intact.
