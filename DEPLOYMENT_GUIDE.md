# Deployment & Setup Guide for React Portfolio

This guide covers how to add new projects dynamically and how to deploy your website live using **Vercel** or **Netlify**.

---

## 1. How to Add New Projects

Because the application is now dynamic, you no longer need to edit any HTML structural files!

1. **Add Images:** 
   Place your new project images inside a new folder within `public/Ar chandan_/` (e.g., `public/Ar chandan_/NewProject/`).
2. **Update `data.js`:**
   Open `src/data.js` and add an array of image paths for your new folder:
   ```js
   export const projectData = {
     // ... existing folders ...
     "NewProject": [
        "Ar chandan_/NewProject/img1.jpg",
        "Ar chandan_/NewProject/img2.jpg"
     ]
   };
   ```
3. **Add it to the Grid:**
   At the very bottom of `src/data.js`, add your new project object to the `projectsList` array:
   ```js
   export const projectsList = [
      // ... existing projects ...
      { 
        id: 'NewProject', 
        title: 'My Gorgeous New Design', 
        thumbnail: 'Ar chandan_/NewProject/img1.jpg' 
      }
   ]
   ```
4. **Done!** The React app will automatically generate the grid card and wire up the image slider page for you.

---

## 2. Deploying Live (Vercel / Netlify)

Vite applications are incredibly fast and easy to deploy.

### Pre-requisites
1. Push your code to a repository on **GitHub** (Recommended). Initialize standard git, commit, and push.

### Option A: Vercel (Recommended for Speed)
1. Go to [Vercel.com](https://vercel.com) and Sign In with GitHub.
2. Click **"Add New Project"**.
3. Import your GitHub repository.
4. **Vercel will auto-detect Vite.** Ensure the settings are:
   - Framework Preset: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy**. Vercel will give you a live URL within minutes!

### Option B: Netlify
1. Go to [Netlify.com](https://netlify.com) and Sign In with GitHub.
2. Click **"Add new site"** > **"Import an existing project"**.
3. Choose your GitHub repository.
4. **Netlify will likely auto-detect Vite.** Ensure settings are:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **Deploy Site**.

*Note: Whenever you push new updates OR new projects to GitHub, Vercel/Netlify will automatically rebuild your site and deploy the changes instantly!*
