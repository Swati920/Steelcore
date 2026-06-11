# SteelCore — Raw Metal Trading Website

A single-page website for a metal raw materials trading company.

## Project Structure

```
steelcore/
├── index.html          ← Main HTML (all 4 sections)
├── css/
│   └── style.css       ← All custom styles + CSS variables
├── js/
│   └── main.js         ← EmailJS init, form validation, animations
├── images/             ← Add your images here
└── README.md
```

## Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Frontend  | HTML5 + CSS3 + JS (ES6) |
| Styling   | Tailwind CSS (CDN)      |
| Email     | EmailJS                 |
| Fonts     | Google Fonts (CDN)      |
| Hosting   | Vercel / Hostinger      |

## Pages / Sections

1. **Home** — Hero, tagline, CTA buttons, stat cards
2. **Services** — 4 service cards with icons
3. **Team** — 4 team member cards with avatars
4. **Contact** — Working form with validation + EmailJS

---

## Setup Instructions

### Step 1 — Open in browser (no server needed)
Just open `index.html` in any browser. Everything works locally.

### Step 2 — Connect EmailJS (to make the form send real emails)

1. Go to [https://www.emailjs.com](https://www.emailjs.com) and create a free account
2. Add an **Email Service** (Gmail, Outlook, etc.) → copy the **Service ID**
3. Create an **Email Template** → copy the **Template ID**
   - Template variables to use: `{{from_name}}`, `{{from_email}}`, `{{phone}}`, `{{material}}`, `{{message}}`
4. Go to **Account → API Keys** → copy your **Public Key**

5. Open `js/main.js` and replace these 3 placeholders:
   ```js
   emailjs.init("YOUR_EMAILJS_PUBLIC_KEY");   // Line 10
   await emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", { ... });  // Line 72
   ```

### Step 3 — Customise content

Update the following in `index.html`:
- Company name (search & replace `SteelCore`)
- Team member names, roles, bios
- Address, phone, email in the contact section
- Stat card numbers (years, tons, clients)

### Step 4 — Deploy to Vercel (free)

```bash
# Install Vercel CLI
npm install -g vercel

# From inside the steelcore/ folder
vercel
```

Or drag-and-drop the folder at [https://vercel.com/new](https://vercel.com/new)

### Step 5 — Deploy to Hostinger

Upload all files via File Manager or FTP to your `public_html/` folder.

---

## Next Steps (Backend — Step 2)

- Node.js + Express server for server-side form handling
- MySQL / MongoDB to store contact form submissions
- reCAPTCHA integration for spam protection
- SSL setup on Hostinger
