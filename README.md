# For Zehrish Appi — Birthday Keepsake

A mobile-first, two-page birthday experience with a gift-box entrance, an interactive sealed envelope and typewriter letter, and a virtual cake celebration.

## Project files

- `index.html` — page structure and content
- `style.css` — visual design, responsive layout, and animations
- `script.js` — envelope, typewriter, music, cake, and confetti interactions
- `assets/music/` — put the birthday instrumental here
- `assets/favicon.svg` — small browser tab icon

## Add your birthday instrumental

1. Choose an MP3 instrumental.
2. Put the file inside `assets/music/`.
3. Rename it exactly to `birthday-instrumental.mp3`.
4. Keep the audio path in `index.html` as it is.

The first tap on **Open Your Gift** attempts to start the music. This is intentional: mobile browsers generally do not allow a website to start audible music before the visitor interacts with the page. The floating player remains available to pause or resume the song.

## Preview on your computer

You can open `index.html` directly in a browser. For a more reliable local preview, use Visual Studio Code with the Live Server extension and choose **Open with Live Server**.

## Publish free with GitHub Pages

1. Create a GitHub repository and upload the contents of this folder (not the zip file itself).
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder, then save.
5. Open the Pages URL GitHub provides. The first publish can take a short while.

## Easy edits

- Change the birthday letter in `script.js`, inside `LETTER_PARAGRAPHS`.
- Change the final dua/message in `index.html`, inside the `final-wish` section.
- Change the title or opening subtitle in `index.html`.
- Adjust the palette near the top of `style.css` in the `:root` section.

No photo files are required. The gift box, envelope, cake, candles, and decorations are drawn with HTML and CSS.
