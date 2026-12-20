# Rabbit Hole Research

Your website, in the "curiosity cabinet" design. It is free to host; the only cost is your domain.

Do this setup once, on a laptop (it is fiddly on a phone). It takes about an hour.

---

## What's inside

- **Homepage** with a featured exhibit, the Six Galleries, Recent Acquisitions, Rules of the Cabinet and a newsletter signup.
- **Gallery pages**: Behind the Screen (movies & series), Myths Decoded, History Rechecked, Ideas Unpacked (psychology, philosophy & big ideas), Inside Industries and Beyond the Scoreline (sports), plus a Field Guide.
- **To rename a gallery**, edit `src/lib/galleries.ts`.
- **Exhibit (article) pages** with an "In thirty seconds" summary, a "How we know this" plaque and a numbered sources list.
- **Catalogue**, **About** and a **404** page.
- **Eight starter exhibits**: one complete guide ("How to Read a Research Paper Without a PhD") and seven marked *In research*, ready for you to fill in.

---

## Step 1 · Buy your domain

Buy `rabbitholeresearch.in` from any registrar (GoDaddy, Namecheap, Hostinger…). Don't buy hosting or a website builder; you only need the domain.

## Step 2 · Put the project on GitHub (free)

GitHub stores your website's files and keeps a history of every change.

1. Create a free account at **github.com**.
2. Click **+** (top right) → **New repository**. Name it `rabbit-hole-research`, choose **Public** or **Private**, and click **Create repository**.
3. On the new page, click **uploading an existing file**.
4. Unzip the folder I gave you, open it, select **everything inside it** and drag it into the GitHub page.
   - On a Mac, press `Cmd + Shift + .` in Finder first, so hidden files like `.pages.yml` and `.gitignore` show up and get uploaded too.
5. Click **Commit changes**.

## Step 3 · Put the site online with Netlify (free)

1. Go to **netlify.com** and sign up **with your GitHub account**.
2. Click **Add new project** → **Import an existing project** → **GitHub**, and pick `rabbit-hole-research`.
3. Netlify reads the settings from `netlify.toml` automatically. Just click **Deploy**.
4. After a minute or two your site is live at a free address like `something.netlify.app`. Open it and check.

From now on, every change you save on GitHub updates the live site automatically.

## Step 4 · Connect your domain

1. In Netlify, open your project → **Domain management** → **Add a domain** → type `rabbitholeresearch.in`.
2. Netlify shows you either nameservers or DNS records. Copy them into your domain registrar's DNS settings, exactly as shown.
3. Wait (minutes, sometimes a few hours). Netlify then turns on HTTPS (the padlock) for free.

## Step 5 · Make it yours

Open `src/site.config.ts` on GitHub (click the file, then the pencil icon) and change:

- `author`: your name, as it should appear on the site.
- `email`: an email address you actually read (used for "Suggest a question").
- `newsletterAction`: see Step 7.

Then edit `src/pages/about.astro` and replace the bracketed line with a few sentences about yourself.

## Step 6 · Write articles in your browser (free)

You don't need to touch code to write. Use **Pages CMS**, a free editor that works with your GitHub project:

1. Go to **app.pagescms.org** and sign in with GitHub.
2. Pick the `rabbit-hole-research` project. You'll see **Exhibits**.
3. Click **Add an entry**, fill in the fields and write the article. Click **Save**.
4. Netlify rebuilds the site within a couple of minutes.

The fields:

| Field | What to put |
|---|---|
| Title | The headline |
| Exhibit number | The next number: 007, 008… |
| Gallery | Which topic it belongs to |
| One-line description | The short line under the headline |
| Status | **On display** to publish, **In research** for "coming soon" |
| Feature on the homepage | Tick this for the one exhibit you want at the top (only one at a time) |
| Illustration | `ball`, `book` or `none` |
| In thirty seconds | 2 to 4 key points |
| How we know this | A short note on your method |
| Sources | Title, link and an optional note for each source |
| Article | The article itself. Use **Heading 2** for section titles |

To finish one of the starter exhibits, open it, write the article, add sources and change Status to **On display**.

## Step 7 · Turn on the newsletter (free)

1. Create a free account at **buttondown.com**. Choose a username.
2. Edit `src/site.config.ts` and replace `YOUR_USERNAME` in `newsletterAction` with your Buttondown username.
3. Save. Signups now go straight to your Buttondown list, and you send each issue from Buttondown.

---

## Optional: work on your computer

If you ever want to preview changes locally, install Node.js, then in this folder run:

```
npm install
npm run dev
```

and open the address it shows.
