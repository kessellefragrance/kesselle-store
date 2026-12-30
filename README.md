# KESSELLE storefront

A lightweight static storefront designed for GitHub Pages.

## Before publishing
1. Open `script.js`.
2. Replace `WHATSAPP_NUMBER` with your business WhatsApp number (international format, digits only).
3. Update the sample products, prices and fragrance descriptions in the `products` array. A price of `0` displays "Price on request".
4. Replace the CSS-generated bottle artwork with your actual product photos when available.

## Publish with GitHub Pages
1. Sign in to GitHub and create a new **public** repository named `kesselle-store`.
2. Upload `index.html`, `styles.css`, `script.js`, and `README.md` to the repository's root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. Wait for GitHub Pages to publish. Your address will normally be `https://YOUR-GITHUB-USERNAME.github.io/kesselle-store/`.

## Important
- This first version uses WhatsApp for order confirmation. It does not collect card details.
- GitHub Pages is static hosting. Do not put Paystack secret keys or private admin credentials in these files.
- Secure Paystack checkout, order storage and a private admin dashboard require a backend or commerce service.
