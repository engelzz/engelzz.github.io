# Matheus Engel, portfolio

https://engelzz.github.io/

Plain HTML, CSS and JavaScript. No packages and no build step: pushing to `main` publishes the site.

## Add an app

1. Save the screenshots in `images/apps/`. A plain phone screenshot, 800 px wide, works as it is. The site draws its own status bar over the top.
2. Add an entry to `js/apps.js`:

   ```js
   {
     name: "New App",
     size: "large", // "large" = professional work, "small" = personal work
     results: [{ value: "10k+", label: "downloads in the first month." }], // optional
     text: "What you did.",
     link: { label: "App Store", url: "https://..." },
     // bar and ink: colours of the status bar and its icons
     screens: [{ src: "images/apps/new-app-home.jpg", bar: "#fff", ink: "#111" }],
   }
   ```

3. Run `node js/apps.test.mjs`. It reports missing fields and images.

Apps appear in list order. Every phone screen of a large app joins the moving strip in the opening, and the first three show beside the text. Tablet screenshots need `device: "tablet"` on the app and stay out of the strip. Small apps show their first two `screens` on a background `colour`, or one landscape `image`. They can also have a `status` and a `stack`.

## Run locally

```sh
python3 -m http.server 8000
```
