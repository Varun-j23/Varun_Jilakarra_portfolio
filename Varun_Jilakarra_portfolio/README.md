# Varun Jilakarra — Full-Stack Portfolio

Clean, modular full-stack portfolio built with **HTML, CSS, JavaScript**, and **Vercel Serverless Functions (`/api/contact`)**.

## Folder Structure

```text
Varun_Jilakarra_portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   └── profile.png
├── resume/
│   └── Varun_Jilakarra_Resume_2027.pdf
├── api/
│   └── contact.js          # Vercel Serverless Function for POST /api/contact
├── package.json
└── vercel.json
```

## How to Update Your GitHub Repo & Redeploy on Vercel

1. Unzip this folder and copy all files into your local clone of `Varun_Jilakarra_portfolio`:
   ```bash
   git clone https://github.com/Varun-j23/Varun_Jilakarra_portfolio.git
   ```
2. Replace the old files with the contents of this ZIP.
3. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Refactor portfolio into full-stack folder structure with 2027 resume"
   git push origin main
   ```
4. Vercel (`https://vercel.com/varun-j23s-projects`) will automatically detect the push and redeploy your site.

### Optional: Email Notifications for Contact Form
In your Vercel Project Settings -> **Environment Variables**, add:
- `RESEND_API_KEY` (free API key from https://resend.com)

Once added, every contact form submission will be emailed directly to `varun568j@gmail.com`.
