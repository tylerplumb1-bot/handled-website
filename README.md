# Handled Landing Page

A modern, clean landing page for the Handled app built with Next.js.

## Design

- Color scheme matches the Handled app (forest green primary)
- Responsive mobile-first design
- Hero section with App Store download link
- Features grid
- Footer with privacy/terms links

## Getting Started

### Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the dev server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Deployment to Vercel

1. Push your code to GitHub, GitLab, or Bitbucket
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Connect your domain (my-handled.com)
5. Deploy!

Vercel will automatically build and deploy on every push to main.

## Customization

- **Colors**: Edit CSS custom properties in `app/globals.css`
- **Content**: Edit text in `app/page.tsx`
- **Styling**: Modify `app/page.module.css`

## Pages to Add

- `/privacy` — Privacy Policy
- `/terms` — Terms of Service
- `/blog` — Blog (future)
- `/shop` — Merch store (future - can integrate Shopify)

## Next Steps

- Replace the App Store link with your actual app URL
- Add privacy policy and terms pages
- Add your app icon/screenshots once finalized
- Set up domain with Vercel
