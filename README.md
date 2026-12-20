# Purple Tee LLC - Landing Page

A clean, responsive landing page for Purple Tee LLC and the Local Links golf tee-time discovery app.

## 🚀 Deployment to GitHub Pages

### Quick Setup

1. **Create a new GitHub repository** (e.g., `purpletee-landing`)

2. **Upload these files** to your repository:
   - `index.html`
   - `styles.css`
   - `privacy-policy.html`
   - `terms-of-service.html`
   - `assets/logo.png` (replace placeholder with your actual logo)
   - `README.md`

3. **Add your logo**:
   - Replace `/assets/logo.png` with your actual Local Links logo image

4. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Under "Source", select "Deploy from a branch"
   - Select branch: `main` (or `master`)
   - Select folder: `/ (root)`
   - Click Save

5. **Access your site**:
   - Your site will be live at: `https://[your-username].github.io/[repo-name]/`

### File Structure

```
/
├── index.html                      # Purple Tee / Local Links landing page
├── styles.css                      # Styles for the Local Links pages
├── privacy-policy.html             # Local Links privacy policy
├── terms-of-service.html           # Local Links terms of use
├── clubmill.html                   # ClubMill landing page
├── clubmill-privacy.html           # ClubMill privacy policy
├── clubmill-terms.html             # ClubMill terms of use
├── clubmill-delete-account.html    # ClubMill account deletion
├── clubmill.css                    # Styles for the ClubMill pages
├── clubmill/
│   └── apple-signin/
│       ├── index.html              # Sign in with Apple return URL
│       └── apple-signin.js         # Hands the Apple result back to ClubMill
├── assets/
│   ├── logo.png                    # Local Links logo
│   └── clubmill/mark.svg           # ClubMill mark
└── README.md
```

## ✨ Features

- ✅ **Vanilla HTML/CSS** - No frameworks, no build process
- ✅ **Fully Responsive** - Mobile, tablet, and desktop optimized
- ✅ **Accessible** - Semantic HTML, proper alt text, keyboard navigation
- ✅ **SEO Ready** - Meta tags, semantic structure
- ✅ **Fast Loading** - Minimal dependencies, optimized assets
- ✅ **GitHub Pages Ready** - Deploy in minutes

## 📝 Content Sections

### Main Page (index.html)
- **Hero**: Company introduction
- **App Section**: Local Links features with logo
- **About**: Purple Tee LLC mission and values
- **Footer**: Contact info and legal links

### Legal Pages
- **Privacy Policy**: Placeholder legal text (update with real content)
- **Terms of Service**: Placeholder legal text (update with real content)

## 🎨 Customization

### Update Logo
Replace `/assets/logo.png` with your logo file (keep the filename)

### Update Colors
Edit `styles.css` - main green color is `#166534`

### Update Content
- Company info: Edit text in `index.html`
- Legal text: Update `privacy-policy.html` and `terms-of-service.html`
- Contact email: `support@purpletee.ai` (search and replace if changing)

## 🛠️ Technical Details

- **No JavaScript dependencies** (except minimal smooth scroll and mobile menu)
- **CSS Grid & Flexbox** for responsive layouts
- **Mobile-first approach** with breakpoints at 768px and 1024px
- **Accessibility features**: ARIA labels, focus styles, reduced motion support
- **Browser support**: All modern browsers (Chrome, Firefox, Safari, Edge)

## ClubMill

ClubMill is a separate Purple Tee LLC game, a sports arcade. The pages call it ClubMill (it was called Clubhouse Millionaire before December 2026), and the file names stay `clubmill*.html`. These pages are not the Local Links privacy policy or terms. Local Links stays on `privacy-policy.html` and `terms-of-service.html`. Do not edit those files to describe this game.

These ClubMill URLs are permanent. App Store, Google Play, and Steam listings link here (or will). Do not rename the files.

- `clubmill.html` — landing page and support URL: `https://purpletee.ai/clubmill.html`
- `clubmill-privacy.html` — privacy policy: `https://purpletee.ai/clubmill-privacy.html`
- `clubmill-terms.html` — terms of use: `https://purpletee.ai/clubmill-terms.html`
- `clubmill-delete-account.html` — the in-app account-deletion instructions: `https://purpletee.ai/clubmill-delete-account.html`. A signed-in web delete page (sign in, then delete, without the game) is still needed before Google sign-in ships on Play; this static page is not it.
- `clubmill/apple-signin/` — Sign in with Apple return URL for ClubMill on Windows: `https://purpletee.ai/clubmill/apple-signin/`. Apple sends the player here after sign-in. The page reads the result from the address fragment, drops the address fragment immediately, and forwards only `id_token` and `state` (or, on cancel or failure, `error`, `error_description` if Apple sent one, and `state`) to ClubMill at `http://127.0.0.1:51175/apple` with a top-level navigation. The Apple `code` stays on this page and is dropped. Tokens stay out of logs, cookies, and web storage. If the fragment is missing, the page asks the player to return to ClubMill and try again. If ClubMill is not listening on port 51175, the browser may show its own connection error for `127.0.0.1`; the fragment has already been cleared, and opening this return URL again shows the same fallback. Keep this folder name; Apple's Services ID return URL points here.

The return page uses the same Content Security Policy as the other ClubMill pages, including `upgrade-insecure-requests`. That directive upgrades subresource requests and form submissions. A cross-origin top-level navigation, which is what `window.location.replace` does here, stays on the URL the page requested. Loopback (`127.0.0.1`) is a potentially trustworthy origin, so browsers treat `http://127.0.0.1` as already authenticated for mixed-content purposes. Nested navigations such as an iframe would be upgraded, which is why this page uses a top-level navigation. `fetch` and form POST are the wrong tools for the same reason: they are subresource or upgraded requests, and ClubMill is listening for a browser visit to `http://127.0.0.1:51175/apple`. If a browser ever rewrote that hop to `https://127.0.0.1:51175/apple`, ClubMill's HTTP listener would miss it and the fallback copy would tell the player to return to the game.

Styles for these pages live in `clubmill.css`. The cabinet screenshots on `clubmill.html` (`assets/clubmill/{golf,football,soccer,baseball}.webp`) are real iPhone captures. When store badges are added, self-host them. Do not hotlink store badges.

## Google Search Console verification

`googlec0ca5cb5b1904db4.html` at the repository root is Google Search Console's URL-prefix ownership verification file for https://purpletee.ai/. It was added in November 2026 so Google Play Console can verify the organization website. The file must stay in place with its name and its one-line contents unchanged, or Google will lose verification. No DNS record is used for this.

## 📧 Contact

Questions or feedback? Email: support@purpletee.ai

## 📄 License

© 2026 Purple Tee LLC. All rights reserved.
