# 🚀 Deployment Guide

## Quick Deploy Options

### 1. Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### 2. Netlify
```bash
npm run build
# Upload dist folder to netlify.com
```

### 3. GitHub Pages
```bash
npm install -g gh-pages
npm run build
npx gh-pages -d dist
```

### 4. Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
npm run build
firebase deploy
```

## Environment Setup

Make sure you have:
- Node.js 16+
- Modern browser with WebGL support
- Fast internet for 3D model loading

## Build Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Build and preview
npm run deploy
```

## Performance Tips

1. **3D Model Optimization**: Compress GLB files using gltf-pipeline
2. **Image Optimization**: Use WebP format for textures
3. **Code Splitting**: Vite handles this automatically
4. **CDN**: Use for faster asset delivery

## Troubleshooting

### Common Issues:
- **White screen**: Check browser console for WebGL errors
- **Slow loading**: Optimize 3D models and textures
- **Mobile issues**: Test on actual devices, not just browser dev tools

### Browser Compatibility:
- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+