# Amogelang Mpe — Personal Linktree

> ⚙️ **Now with a Node/Express backend for user trials + subscriptions**
>
> - run `npm install` then `npm run dev` to start the server
> - API lives in `server.js`; Stripe keys go in `.env`
> - see the bottom of this file for instructions on signing up and webhooks


## Project Structure

```
amogelang-linktree/
├── index.html          ← Main page (all content lives here)
├── style.css           ← All styles
├── script.js           ← Tab switching + email form logic
└── assets/
    ├── images/         ← Photos go here
    │   ├── hero.jpg            ← Cover photo (replaces placeholder)
    │   ├── thumb-yt-1.jpg      ← YouTube video thumbnails
    │   ├── thumb-yt-2.jpg
    │   ├── thumb-yt-3.jpg
    │   ├── thumb-tt-1.jpg      ← TikTok video thumbnails
    │   ├── thumb-tt-2.jpg
    │   ├── thumb-tt-3.jpg
    │   ├── product-1.jpg       ← Shop product images
    │   ├── product-2.jpg
    │   ├── product-3.jpg
    │   ├── product-4.jpg
    │   ├── press-vogue.jpg     ← Press feature images
    │   ├── press-drum.jpg
    │   ├── press-forbes.jpg
    │   └── press-elle.jpg
    ├── fonts/           ← (optional) Self-hosted fonts if going offline
    ├── icons/           ← (optional) SVG icon files
    └── videos/          ← (optional) Self-hosted video files

```

## How to Customise

### 1. Add your cover photo
In `index.html`, find the `.hero` section and replace:
```html
<div class="hero-placeholder">...</div>
```
with:
```html
<img src="assets/images/hero.jpg" alt="Amogelang Mpe" />
```

### 2. Update your social links
Search for `href="#"` inside the `.socials` section and replace with your real URLs.

### 3. Update follower counts
Find the `.stats-bar` section and update the numbers.

### 4. Add video thumbnails
Replace the `.video-thumb` gradient divs with real images:
```html
<div class="video-thumb">
  <img src="assets/images/thumb-yt-1.jpg" alt="Video title" />
  <div class="play-btn">...</div>
</div>
```

### 5. Add product images
Replace `.product-img` gradient divs with:
```html
<img class="product-img" src="assets/images/product-1.jpg" alt="Linen Co-ord Set" />
```

### 6. Add press images
Replace `.press-img` divs with:
```html
<img class="press-img" src="assets/images/press-vogue.jpg" alt="Vogue SA" />
```

### 7. Update links, prices & text
All content is in `index.html` — search for placeholder text and swap in your real info.

---

To run locally, just open `index.html` in any browser. No build tools needed.

---

## Backend API & billing

Once you install dependencies (`npm install`), the Express server provides a
very small API for user accounts and Stripe subscriptions:

* **POST /api/signup** – body `{ email: string }`. Creates a Stripe customer
  and a subscription with a 30‑day trial. Returns `{ userId, subscription }
  `.
* **GET /api/user/:id** – lookup the local user record (status will be
  `trialing`, `active`, `past_due`, etc.).
* **POST /webhook** – Stripe webhook endpoint. Configure a webhook URL in the
  dashboard and set `STRIPE_WEBHOOK_SECRET` in your `.env` file.

User data is stored in `data.json` for now; replace with a real database when
you scale.

**Notes:**

1. You must set the environment variables in `.env` before starting the server.
2. `npm run dev` will restart the server on changes (requires nodemon).
3. The static site can be served from `public/` or left at root.

