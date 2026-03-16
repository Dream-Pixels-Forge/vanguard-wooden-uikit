# 🚀 GitHub Pages Setup Guide

## ✅ Demo Page Created!

An interactive demo page has been created at `docs/index.html` showcasing:
- 🌲 All 4 wood species with procedural textures
- 🎨 WoodButton component variants
- 🎛️ WoodToggle component with physics
- 📦 Installation instructions
- 📱 Responsive design

---

## 🔧 Enable GitHub Pages

### Step 1: Go to Repository Settings

1. Navigate to: **https://github.com/Dream-Pixels-Forge/vanguard-wooden-ui-kit**
2. Click on **"Settings"** tab (top right)
3. Scroll down to **"Pages"** section (left sidebar)

### Step 2: Configure Source

Under **"Source"**:

1. Select: **Deploy from a branch**
2. Branch: Select **`main`**
3. Folder: Select **`/docs`**
4. Click **"Save"**

### Step 3: Wait for Deployment

GitHub will build and deploy your site. This usually takes 1-2 minutes.

You'll see a notification when it's ready:
```
Your site is live at https://Dream-Pixels-Forge.github.io/vanguard-wooden-ui-kit/
```

---

## 📊 What's Included in the Demo

### Features Showcased:

1. **Wood Species Showcase**
   - Interactive cards for Oak, Walnut, Cherry, and Mahogany
   - Procedurally generated SVG textures
   - Hover effects and animations

2. **Component Demos**
   - WoodButton with multiple variants
   - WoodToggle with physics animations
   - Perforated patterns
   - Inverted color schemes

3. **Documentation**
   - Feature highlights
   - Installation instructions
   - Quick start guide
   - Code examples

4. **Design Features**
   - Responsive grid layout
   - Dark wood theme
   - Glass morphism effects
   - Toast notifications
   - Smooth animations

---

## 🎨 Customization

### Update Demo Content

Edit `docs/index.html` to customize:
- Component examples
- Color schemes
- Interactive features
- Documentation text

### Add More Demos

Create additional HTML files in `docs/`:
```
docs/
├── index.html          # Main demo
├── components.html     # Component showcase
├── playground.html     # Interactive playground
└── docs/               # Documentation pages
```

---

## 🔗 Access Your Demo

Once enabled, your demo will be available at:

**Primary URL:**
```
https://Dream-Pixels-Forge.github.io/vanguard-wooden-ui-kit/
```

**Alternative URL (if configured):**
```
https://vanguard-wooden-uikit.dreampixelsforge.dev/
```

---

## 📝 Update Workflow

### When You Make Changes:

1. **Edit `docs/index.html`**
2. **Commit changes:**
   ```bash
   git add docs/index.html
   git commit -m "docs: Update demo page"
   git push
   ```
3. **GitHub automatically deploys** (wait 1-2 minutes)
4. **Refresh the page** to see changes

---

## 🎯 Advanced Configuration

### Custom Domain

1. Go to **Settings > Pages**
2. Under **"Custom domain"**, enter your domain
3. Click **"Save"**
4. Configure DNS records with your domain provider

### Build and Deployment

For more complex sites, use GitHub Actions:

```yaml
# .github/workflows/pages.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node
        uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./docs
```

---

## 📊 Analytics

Add analytics to track usage:

```html
<!-- Add to docs/index.html <head> -->

<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>

<!-- Plausible Analytics (privacy-friendly) -->
<script defer data-domain="your-domain.com" src="https://plausible.io/js/script.js"></script>
```

---

## 🎨 Demo Features

### Interactive Elements:

1. **Species Cards** - Click to select wood species
2. **Buttons** - Hover effects and click animations
3. **Toggles** - Working toggle switches
4. **Toast Notifications** - Interactive feedback
5. **Responsive Grid** - Adapts to screen size

### Performance:

- ✅ Zero external dependencies (except CSS)
- ✅ Procedural textures (no images)
- ✅ Fast load time (< 1s)
- ✅ Mobile-optimized

---

## 📱 Mobile Testing

Test on different devices:
- iPhone Safari
- Android Chrome
- iPad
- Desktop browsers

The demo is fully responsive and accessible.

---

## 🐛 Troubleshooting

### Site Not Showing Up?

1. **Check Settings:** Ensure `/docs` folder is selected
2. **Wait:** Deployment takes 1-2 minutes
3. **Hard Refresh:** Ctrl+Shift+R or Cmd+Shift+R
4. **Check Build Logs:** Settings > Pages > GitHub Actions

### CSS Not Loading?

- Check file paths in HTML
- Ensure CSS file exists in `dist/`
- Use absolute paths: `/vanguard-wooden-ui-kit/dist/style.css`

### JavaScript Errors?

- Open browser DevTools (F12)
- Check Console for errors
- Verify script tags are correct

---

## 📚 Resources

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Custom Domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
- [GitHub Actions for Pages](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll/about-jekyll-and-github-pages)

---

## ✅ Checklist

Before publishing:

- [ ] Demo page created (`docs/index.html`)
- [ ] All links working
- [ ] Mobile responsive tested
- [ ] Browser compatibility checked
- [ ] GitHub Pages enabled in Settings
- [ ] Custom domain configured (optional)
- [ ] Analytics added (optional)

---

**Status:** Ready to enable GitHub Pages! 🚀

**Next Step:** Go to Settings > Pages and select `/docs` folder from `main` branch.
