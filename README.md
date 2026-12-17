# For Yehani Ruwindi ♡

A romantic, responsive, English-only website made with plain HTML, CSS and JavaScript. No framework, build tools, backend, or paid service required.

## Run locally
1. Extract the ZIP.
2. Open this folder in VS Code.
3. Open `index.html` with the Live Server extension, or double-click it to open in a browser.

## Personalize the letter
Edit the paragraphs inside the `letter-body` section in `index.html`. Make the wording your own before sharing.

## Add photos permanently
The three gallery boxes currently let you preview a selected image in your browser only. They do not upload or save photos.
1. Put your chosen photos in `assets/images/`, e.g. `yehani-1.jpg`.
2. In `index.html`, change the matching image tag to include a source:
   `<img id="preview1" src="assets/images/yehani-1.jpg" alt="A favourite memory">`
3. Add `has-image` to its label class, e.g. `class="photo-slot large has-image"`.
4. Repeat for the other two photos. Any photos published on a public GitHub Pages site can be viewed by anyone.

## Publish with GitHub Pages
1. Create a new GitHub repository, for example `yehani-ruwindi`.
2. Open this extracted folder in VS Code and open Terminal.
3. Run:
   ```bash
   git init
   git add .
   git commit -m "Create romantic website for Yehani"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/yehani-ruwindi.git
   git push -u origin main
   ```
4. In GitHub, go to **Settings → Pages**.
5. Choose **Deploy from a branch**, select `main` and `/(root)`, then Save.
6. Your site will be at `https://YOUR-USERNAME.github.io/yehani-ruwindi/`.

## Notes
- English only; no Sinhala translation.
- The website has no music or sound autoplay.
- Google Fonts load over the internet; fallback fonts are included.
