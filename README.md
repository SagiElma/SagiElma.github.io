# Sagi Elmaliach · Portfolio

Static site for GitHub Pages. No build step.

## Publish on GitHub Pages (account: sagi.elma@gmail.com)
1. Sign in to github.com with your personal account.
2. Create a new public repository named `<your-username>.github.io` (this gives the address https://<your-username>.github.io).
   Or any name, e.g. `portfolio`, for https://<your-username>.github.io/portfolio/.
3. In the repository click **Add file → Upload files**, drag in everything inside this folder (index.html, README.md and the whole `assets` folder), then **Commit changes**.
4. Go to **Settings → Pages**, under "Build and deployment" choose **Deploy from a branch**, branch `main`, folder `/ (root)`, **Save**.
5. Wait 1–2 minutes, then open the address shown at the top of the Pages screen.

## Updating content
- Showreel: replace `assets/video/showreel.mp4` (H.264 MP4, ideally under 50 MB).
- Films: put MP4s in `assets/video/films/` and posters in `assets/img/films/`, then add entries in `assets/films.js`.
- Resume: replace `assets/Sagi_Elmaliach_Resume.pdf`.
- Text: edit `index.html`.
