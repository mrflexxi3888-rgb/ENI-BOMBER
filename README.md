<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# ENI BOMBER | Professional Stress Tester

A powerful stress testing suite with AI-powered analysis capabilities.

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   ```bash
   npm install
   ```
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   ```bash
   npm run dev
   ```

## Deploy to Netlify

This project is configured for easy deployment to Netlify.

### Option 1: Deploy with Netlify CLI
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

### Option 2: Deploy via Git
1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Netlify
3. Set the build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Add your `GEMINI_API_KEY` as an environment variable in Netlify dashboard

### Option 3: Drag & Drop
1. Run `npm run build` locally
2. Drag the `dist` folder to Netlify's deploy area

## Environment Variables

For Netlify deployment, you'll need to set:
- `GEMINI_API_KEY` - Your Google Gemini API key

You can set this in the Netlify dashboard under Site settings → Environment variables.
