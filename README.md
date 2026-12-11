# Lili's Little Internet

A tiny pastel scrapbook-style art journal. It is a static website made with HTML, CSS and JavaScript.

## Preview on your computer
1. Unzip the folder.
2. Open `index.html` in a web browser.

## Make it yours
- Change the website title, introduction, about text and email link in `index.html`.
- Change colors, fonts, spacing and layouts in `style.css` (the color variables are near the top).
- Add, edit or remove journal entries in `posts.js`.
- Put image and video files in the `images` folder, then reference them in `posts.js`.

### Example entry with an image
```js
{
  date: "DECEMBER 2026",
  category: "photographs",
  title: "A day in fragments",
  text: "A few things I wanted to keep.",
  media: {
    type: "image",
    src: "images/day-in-fragments.jpg",
    caption: "December light"
  }
}
```

### Example entry with a video
```js
{
  date: "DECEMBER 2026",
  category: "moving image",
  title: "A short experiment",
  text: "A note about the work.",
  media: { type: "video", src: "images/short-experiment.mp4" }
}
```

Use reasonably compressed video files. Large videos can make the site slow and may exceed hosting limits. For longer videos, embed a YouTube or Vimeo video instead.

## Publish free with GitHub Pages
1. Create or sign in to a GitHub account at https://github.com.
2. Create a **new public repository** named `lilis-little-internet` (or another name you like).
3. Upload the contents of this folder to the repository's top level. Make sure `index.html`, `style.css`, `script.js` and `posts.js` are at the top level, not buried inside another folder.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Choose branch **main** and folder **/(root)**, then click **Save**.
7. Wait a few minutes, then refresh the Pages section. Your site address will look like:
   `https://YOUR-USERNAME.github.io/lilis-little-internet/`

GitHub Pages sites are public on the internet. Only upload work and personal information you are comfortable sharing publicly. You do not need to buy a domain.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
