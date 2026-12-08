# A Little World Made for Iqra 🌿

A birthday memory website for Iqra Kishwar. It's plain HTML, CSS and JavaScript, with no libraries and no build step.

```
birthday-memory-website/
├── index.html          the page structure (all the sections)
├── style.css           colours, fonts, layout and animations
├── script.js           photos, captions, story chapters and all the interactions
├── assets/
│   ├── images/         your photos (photo-01.jpg … photo-14.jpg)
│   ├── music/          optional: put an mp3 here if you want your own song
│   └── illustrations/  optional: extra artwork
└── README.md
```

## 1. Run it on your computer

The simplest way is to double-click `index.html` and it opens in your browser.

For a smoother preview, use VS Code:
1. Open the folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**. The page reloads whenever you save a file.

## 2. Add or replace photos

All the photo settings are at the top of `script.js`, between the lines marked `EDIT YOUR PHOTOS & CAPTIONS HERE`.

To replace a photo, put the new image in `assets/images/` using the same file name, for example `photo-03.jpg`.

To add a photo:
1. Copy it into `assets/images/`, for example as `photo-15.jpg`.
2. Add a line to the `PHOTOS` list in `script.js`:
   ```js
   {src:"assets/images/photo-15.jpg",cap:"Our little moments."},
   ```

To change a caption, edit the `cap:"..."` text. To change the order, move the lines up or down.

Tip: resize big phone photos to about 1200px wide before adding them so the page loads fast on mobile. You can use https://squoosh.app for this.

`photo-13.jpg` (the blurry one) is included in the folder but isn't used on the page.

## 3. Put a real photo on a story chapter

In `script.js`, find the `TIMELINE` list. Each chapter has `photo:null`, which shows the small illustration (🚌 🎧 🪟 …).

Change `null` to the **position** of a photo in the `PHOTOS` list. Counting starts at 0, so the first photo is `0`, the second is `1`, and so on:
```js
{icon:"🚌",t:"A random bus seat",d:"...",photo:3},
```

## 4. Edit the text

- The letter, the section headings and the final message are in `index.html`. Search for the words you want to change.
- The story chapters, reasons and funny flip cards are in the `TIMELINE`, `REASONS` and `FUN` lists in `script.js`.

## 5. Music

The ♫ button plays a soft Happy Birthday tune made in the browser, so no music file is needed. It never autoplays.

## 6. Deploy with GitHub Pages (free public link)

1. Create a free account at https://github.com and sign in.
2. Click **New repository**, name it `happy-birthday-iqra`, set it to **Public**, and click **Create repository**.
3. On the new repository page, click **uploading an existing file**.
4. Drag in **everything inside** the `birthday-memory-website` folder: `index.html`, `style.css`, `script.js`, `README.md` and the `assets` folder. Then click **Commit changes**.
5. Go to **Settings → Pages**. Under *Branch*, choose `main` and `/ (root)`, then click **Save**.
6. Wait 1–2 minutes and refresh. Your link appears at the top, for example:
   `https://YOUR-USERNAME.github.io/happy-birthday-iqra/`

When you change something later, upload the changed file again and the site updates in a minute or two.

## 7. Or deploy with Netlify (drag and drop)

1. Go to https://app.netlify.com/drop.
2. Drag the whole `birthday-memory-website` folder onto the page.
3. You get a live link straight away, like `https://something-random.netlify.app`. Sign up to keep it and rename it under **Site settings → Change site name**, for example `happy-birthday-iqra.netlify.app`.

## 8. Before you share it

Open the link on your phone and check:
- every photo loads,
- the gift box, the "One more surprise" button, the flip cards and the candles all work,
- the music button plays and pauses.

Then send her the link. Happy birthday, Iqra 🤍
