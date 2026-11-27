# 🚀 cPanel Deployment Guide
## *Wonders from Ghana's Volta River*

Everything you need to ship the site to a cPanel-hosted domain.

---

## 📦 What you're uploading

**One file:** `wonders-deploy.zip` (~19 MB)
- It contains the complete production build: minified JS/CSS, all images, fonts, `.htaccess`, `robots.txt`, `sitemap.xml`, `index.html`, and the favicons.
- It's located at the project root: `C:\Users\HP\Desktop\SOS POWERHOUSE\WONDERS FROM GH PAGE\wonders-deploy.zip`

---

## 🟢 OPTION A — Upload via cPanel File Manager (easiest)

### 1 · Log into cPanel
- Open your hosting provider's cPanel URL (usually `https://yourdomain.com/cpanel` or via the link in your hosting welcome email)
- Sign in with your hosting credentials

### 2 · Open File Manager → `public_html`
- On the cPanel dashboard, find **File Manager** (under the *Files* section)
- Navigate into `public_html/`
- This is where the site lives — anything here serves at `https://yourdomain.com/`

### 3 · Show hidden files (CRITICAL)
- In File Manager, click **Settings** (top right)
- Tick ✅ **"Show Hidden Files (dotfiles)"**
- Click **Save**

> Without this, `.htaccess` will be invisible — and **the SPA won't route correctly** (you'll get 404s when refreshing any section anchor).

### 4 · Clean the existing folder
- Select everything currently inside `public_html/` (default placeholder index, cgi-bin, etc.)
- **Don't delete `cgi-bin`** — it's a system folder some hosts require. Just leave it.
- Delete the default `index.html` / `index.php` if there is one
- Delete any old `wp-*` or demo files

### 5 · Upload the zip
- Click **Upload** (top toolbar)
- Drag `wonders-deploy.zip` into the upload area
- Wait for the green progress bar to hit 100%
- Click **Go Back to "/home/.../public_html"** at the bottom

### 6 · Extract
- Right-click `wonders-deploy.zip` → **Extract**
- In the dialog, the path should already be `/public_html` — confirm and click **Extract Files**
- When it finishes, click **Close**

### 7 · Delete the zip
- Right-click `wonders-deploy.zip` → **Delete** (keeps `public_html/` clean)

### 8 · Verify the files
You should now see in `public_html/`:
```
.htaccess
_headers          (harmless — Netlify config, can be deleted if you like)
apple-touch-icon.png
assets/           (folder with JS/CSS chunks)
favicon-16x16.png
favicon-32x32.png
images/           (folder)
index.html
robots.txt
sitemap.xml
```

---

## 🔵 OPTION B — Upload via FTP (FileZilla / WinSCP)

1. Get FTP credentials from cPanel → **FTP Accounts**
2. Connect with FileZilla or WinSCP
3. In your FTP client, enable **"Show hidden files"** (View menu → Show Hidden Files)
4. Extract `wonders-deploy.zip` locally first (right-click → Extract All)
5. Open the extracted folder
6. Drag every file/folder (including `.htaccess`) into the remote `/public_html/` folder
7. Wait for upload to finish (19 MB on a normal connection = under 2 min)

---

## 🌐 Pointing your domain

If `public_html` is your **primary domain's root**, you're done — visit `https://yourdomain.com` to see it.

If you're using an **addon domain** or **subdomain**:
- In cPanel → **Domains** (or **Addon Domains**), make sure the domain's document root points to `public_html` (or to the subfolder you uploaded into)
- DNS propagation takes 5 min – 24 hrs after pointing nameservers

---

## 🔒 Enable HTTPS (Let's Encrypt — free)

After the site is live:

1. cPanel → **SSL/TLS Status** (or **SSL/TLS** → **Manage SSL Sites**)
2. Find your domain in the list
3. Click **Run AutoSSL** (or **Install SSL Certificate** if AutoSSL isn't enabled)
4. Wait 1–5 minutes — Let's Encrypt issues a free cert
5. Visit `https://yourdomain.com` to confirm the padlock appears

### After HTTPS is confirmed working

Open `.htaccess` in File Manager → **Edit**, find these two commented lines and **uncomment them** (remove the `#`):

```apache
RewriteCond %{HTTPS} !=on
RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

Also uncomment the HSTS line:
```apache
Header always set Strict-Transport-Security "max-age=63072000; includeSubDomains; preload"
```

Save. Now every visitor is redirected to HTTPS and the browser remembers it.

---

## ✅ Post-deploy verification checklist

Open `https://yourdomain.com` and verify:

- [ ] Hero loads with the singing fish and headline
- [ ] Scroll through — parallax + smooth scroll works
- [ ] Click any nav link (e.g. *Reviews*) — page scrolls to the section
- [ ] **Refresh the page while on `#reviews`** — you should still see the site (NOT a 404). If 404, `.htaccess` isn't being read.
- [ ] Open DevTools → Network — all assets return 200 OK, no 404s
- [ ] Open DevTools → Console — no errors
- [ ] Test on mobile — sticky CTA appears, mobile menu opens
- [ ] Click an Amazon CTA — opens Amazon in a new tab (placeholder URLs for now)
- [ ] Visit `/robots.txt` and `/sitemap.xml` directly — both should load as plain text/XML

---

## 🛠 Troubleshooting

### "404 Not Found" when I refresh a section anchor
→ `.htaccess` isn't being applied. Check:
1. The file actually exists in `public_html/` (enable Show Hidden Files)
2. mod_rewrite is enabled on your host (most cPanel installs have it by default; if not, contact support)

### "Forbidden — You don't have permission to access this resource"
→ File permissions. In File Manager, select all files → **Permissions**:
- Folders: `755`
- Files: `644`
- `.htaccess`: `644`

### Site loads but CSS/JS doesn't load (broken layout)
→ Open DevTools → Network — if you see 404s on `/assets/*` files:
- Check that the `assets/` folder is at the root of `public_html/`, not nested inside another folder
- If you're deploying to a subdirectory (e.g. `public_html/wonders/`) instead of the domain root, you need to rebuild with a base path. See "Deploying to a subdirectory" below.

### Mixed content warning on HTTPS
→ All asset URLs are relative in this build, so this shouldn't happen. If it does, check your `index.html` for any hardcoded `http://` references.

### Images don't load
→ Confirm the `images/` folder is at the root of `public_html/`. If you uploaded the `dist` folder by mistake, move everything one level up.

---

## 🔁 Deploying updates later

Whenever you make code changes:

```powershell
# In the project root
npm run build           # Rebuild dist/
# Then re-zip:
Compress-Archive -Path "dist\*" -DestinationPath "wonders-deploy.zip" -Force
```

Then re-upload `wonders-deploy.zip` and extract — overwrite when prompted. Done.

**Faster approach for small text/style tweaks:** instead of re-zipping the whole site, just edit the specific file in cPanel's File Manager (Right-click → Edit) and save.

---

## 📂 Deploying to a subdirectory (e.g. `public_html/wonders/` instead of root)

If your site lives at `https://yourdomain.com/wonders/` instead of the domain root:

1. Edit `vite.config.js` and add `base: '/wonders/'` to the config:
   ```js
   export default defineConfig({
     base: '/wonders/',
     plugins: [react()],
     // ... rest of config
   });
   ```
2. Rebuild: `npm run build`
3. Re-zip and upload to `public_html/wonders/`
4. Update `.htaccess` `RewriteBase /wonders/` instead of `RewriteBase /`

---

## 🎯 What's already configured for you

`.htaccess` in the zip handles:
- ✅ **SPA routing** — refreshing any section URL serves `index.html`
- ✅ **7 security headers** — CSP, X-Frame-Options, Referrer-Policy, etc.
- ✅ **Gzip + Brotli compression** for all text assets
- ✅ **1-year immutable cache** on hashed JS/CSS/images/fonts
- ✅ **No-cache** on HTML so updates appear instantly
- ✅ **CORS for fonts**
- ✅ **Blocked access** to sensitive files like `package.json`, `.env`, configs
- ✅ **HTTPS redirect** (commented — uncomment after SSL is live)
- ✅ **HSTS** (commented — uncomment after SSL is live)

---

## 📞 If you get stuck

The site is a static SPA — there's no PHP, no database, no Node runtime on the server. cPanel just serves files. If something's broken, it's almost always one of:
1. `.htaccess` not present / not readable
2. Files in the wrong folder (one level too deep)
3. Permissions wrong (folders need `755`, files need `644`)

Send me a screenshot of `public_html/` (with hidden files visible) and I'll diagnose.

**You're ready. Upload and ship.** ⭐
