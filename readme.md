# Viplav Fauzdar — AI Engineering Consultant Portfolio

This is the source code for my personal portfolio website, built with **HTML**, **Tailwind CSS**, and deployed on **Netlify**.

The site showcases my work as an AI Engineering Consultant, including:
- AI-powered application demos (Agentic AI + Dashboards)
- Recent writing pulled from my Medium blog
- Contact form with SMTP integration (Zoho Mail)

## 🚀 Features
- **Responsive design** using Tailwind CSS
- **Dynamic Medium posts** loaded via RSS + preview text
- **Live project previews** with hover effects
- **Contact form** wired to a Netlify Function using Nodemailer + Zoho Mail SMTP
- **Dark mode** support
- **Google Analytics 4** tracking integrated for visitor insights.
- Deployed and hosted on Netlify with CI/CD

## 📂 Project Structure
```
portfolio/
├── assets/                # Images, icons, and static files
├── netlify/functions/     # Serverless functions (contact form handler)
├── index.html              # Main HTML file
├── package.json            # Dependencies (Nodemailer)
├── tailwind.config.js      # Tailwind configuration
└── readme.md               # This file
```

## 🛠 Local Development
1. **Clone the repo**:
   ```bash
   git clone https://github.com/yourusername/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

2.5 **Install Netlify CLI** (if not already installed):
   ```bash
   npm install -g netlify-cli
   ```
   This allows you to run and test Netlify Functions locally, as well as deploy from the command line.

4. **Set up environment variables** in `.env`:
   ```
   SMTP_HOST=your-smtp-host
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your-email@example.com
   SMTP_PASS=YOUR_SMTP_PASSWORD
   FROM_EMAIL=your-email@example.com
   ```

5. **Run locally with Netlify CLI**:
   ```bash
   netlify dev
   ```
   This serves your site at `http://localhost:8888` and runs Netlify Functions locally.

## 🌐 Deployment
- Push changes to `main` and Netlify will automatically rebuild and deploy.
- Environment variables are configured in **Netlify → Site Settings → Environment variables**.
- Google Analytics is now integrated for tracking visitor data.

## 📧 Contact Form
- Uses a Netlify serverless function (`netlify/functions/contact.js`) with Nodemailer.
- SMTP configured for Zoho Mail but works with any SMTP provider.

## 📜 License
This project is open-source and available under the [MIT License](LICENSE).

---
**Author:** Viplav Fauzdar — [Portfolio](https://viplavfauzdar.com) | [Medium](https://medium.com/@viplav.fauzdar) | [GitHub](https://github.com/viplavfauzdar)