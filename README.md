# EverAfter ✿ K-pop Merch Demo Shop

School-project storefront. Plain HTML/CSS/JS, no build step.

## Files (keep them all in the same folder)
- `index.html`, `style.css`, `script.js` – the shop
- `features.css`, `features.js` – slideshow (New Arrivals / Recommendations)
- `auth.css`, `auth.js` – **login / create account** (new)
- `images/` and `music/` folders – product photos and background music

## Login / Create account
- Header **Login** button opens Log in / Create account.
- Checkout needs a logged-in account; name, phone and address are auto-filled.
- Logged-in menu: edit profile, change password, My orders, Log out, Delete account.
- Passwords are stored as a salted PBKDF2 hash (never plain text).
- Settings are at the top of `auth.js` (e.g. `REQUIRE_LOGIN_TO_CHECKOUT = false` lets guests order).

**Limit:** GitHub Pages is static hosting, so accounts live in each visitor's own
browser (localStorage). An account made on one phone will not exist on another.
For shared accounts, replace the functions in the `STORAGE` section of `auth.js`
with Firebase Authentication or Supabase Auth (both work from GitHub Pages).

## Put it on GitHub (easiest way, no commands)
1. Sign in at github.com -> **New repository** -> name it `everafter-shop` -> Public -> Create.
2. Click **uploading an existing file**, drag in ALL files and folders (including `images/`, `music/`, `.github/`), then **Commit changes**.
3. **Settings -> Pages -> Source: Deploy from a branch -> main / (root) -> Save**
   (or choose **GitHub Actions** to use the included `.github/workflows/pages.yml`; pick one, not both).
4. After a minute your site is live at `https://YOUR-USERNAME.github.io/everafter-shop/`.

## Put it on GitHub (with Git commands)
```bash
cd path/to/your/shop-folder
git init
git add .
git commit -m "EverAfter shop with login"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/everafter-shop.git
git push -u origin main
```
Later updates: `git add . && git commit -m "update" && git push`.

Demo only: no real payments, prices and stock are made up.
