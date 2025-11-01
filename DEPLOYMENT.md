# 🚀 Deployment Guide

This guide will help you deploy the Blood Bank web application to production.

## Prerequisites

- Firebase project set up
- Environment variables configured
- All tests passing
- Build successful locally

## Firebase Hosting Deployment

### 1. Install Firebase CLI

```bash
npm install -g firebase-tools
```

### 2. Login to Firebase

```bash
firebase login
```

### 3. Initialize Firebase in your project

```bash
firebase init
```

Select the following options:
- ✅ Hosting: Configure files for Firebase Hosting
- ✅ Firestore: Configure security rules and indexes files
- ✅ Storage: Configure a security rules file for Cloud Storage

### 4. Configure Firebase

When prompted:
- **Project**: Select your Firebase project
- **Public directory**: `build`
- **Single-page app**: `Yes`
- **Overwrite index.html**: `No`

### 5. Build and Deploy

```bash
# Build the project
npm run build

# Deploy to Firebase
firebase deploy
```

### 6. Verify Deployment

Visit your Firebase hosting URL to verify the deployment.

## Environment Setup

### 1. Set Environment Variables

In Firebase Console:
1. Go to Project Settings
2. Navigate to "Environment Variables"
3. Add your production environment variables

### 2. Update Firebase Configuration

Ensure your `.env` file contains production values:

```env
REACT_APP_FIREBASE_API_KEY=your_production_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your_project_id
REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
REACT_APP_FIREBASE_APP_ID=your_app_id
```

## Database Setup

### 1. Deploy Firestore Rules

```bash
firebase deploy --only firestore:rules
```

### 2. Deploy Firestore Indexes

```bash
firebase deploy --only firestore:indexes
```

### 3. Deploy Storage Rules

```bash
firebase deploy --only storage
```

## Alternative Deployment Options

### Vercel

1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Netlify

1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Set environment variables in Netlify dashboard

### AWS S3 + CloudFront

1. Build the project: `npm run build`
2. Upload `build` folder to S3 bucket
3. Configure CloudFront distribution
4. Set up custom domain

## Post-Deployment Checklist

- [ ] Verify all pages load correctly
- [ ] Test authentication flow
- [ ] Check responsive design on mobile
- [ ] Verify Firebase rules are working
- [ ] Test emergency features
- [ ] Check console for errors
- [ ] Verify SEO meta tags
- [ ] Test PWA functionality

## Monitoring and Analytics

### 1. Enable Firebase Analytics

In Firebase Console:
1. Go to Analytics
2. Enable Google Analytics
3. Configure events tracking

### 2. Set up Error Monitoring

Consider adding:
- Sentry for error tracking
- Google Analytics for user behavior
- Firebase Performance Monitoring

## Security Considerations

- [ ] Review Firebase security rules
- [ ] Enable HTTPS only
- [ ] Set up proper CORS policies
- [ ] Configure CSP headers
- [ ] Regular security audits

## Performance Optimization

- [ ] Enable Firebase Hosting CDN
- [ ] Optimize images and assets
- [ ] Implement service worker for caching
- [ ] Monitor Core Web Vitals

## Backup and Recovery

- [ ] Set up Firestore backups
- [ ] Document recovery procedures
- [ ] Test backup restoration
- [ ] Regular backup verification

## Maintenance

- [ ] Regular dependency updates
- [ ] Security patch management
- [ ] Performance monitoring
- [ ] User feedback collection
- [ ] Regular testing

## Troubleshooting

### Common Issues

1. **Build fails**: Check environment variables
2. **Authentication not working**: Verify Firebase config
3. **Database access denied**: Check Firestore rules
4. **Images not loading**: Verify storage rules
5. **Routing issues**: Check Firebase hosting config

### Support

For deployment issues:
- Check Firebase documentation
- Review error logs in Firebase Console
- Contact Firebase support if needed

---

**Remember**: Always test thoroughly in a staging environment before deploying to production!

