# SteelCore Backend — MongoDB Version

## Folder Structure

```
steelcore-backend/
├── server.js
├── package.json
├── .env.example          ← copy to .env and fill values
├── config/
│   └── db.js             ← MongoDB connection
├── models/
│   └── Contact.js        ← Mongoose schema
├── routes/
│   └── contact.js        ← API routes + validation
├── controllers/
│   └── contactController.js  ← save to DB + send email
└── middleware/
    └── recaptcha.js      ← reCAPTCHA verification


```
MongoDB 
Username:- swatidhir027_db_user
Password:- Gg4cz278QscASZte

mongodb+srv://swatidhir027_db_user:Gg4cz278QscASZte@steelcore.og2jg47.mongodb.net/?appName=SteelCore

---

## Step-by-Step Setup

### Step 1 — MongoDB Atlas (free, no install)

1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create a free account
3. Click **"Build a Database"** → choose **FREE (M0 Sandbox)**
4. Choose provider: **AWS** → Region: closest to you → Click **Create**
5. **Username & Password** → set a username and password → click **Create User**
6. **IP Access** → click **"Add My Current IP"** → click **Finish**
7. Click **Connect** → **Drivers** → choose **Node.js**
8. Copy the connection string — looks like:
   ```
   mongodb+srv://youruser:yourpassword@cluster0.abc12.mongodb.net/?retryWrites=true&w=majority
   ```
9. Add your database name to it:
   ```
   mongodb+srv://youruser:yourpassword@cluster0.abc12.mongodb.net/steelcore?retryWrites=true&w=majority
   ```

---

### Step 2 — Create .env file

```bash
# In steelcore-backend folder
copy .env.example .env
```

Open `.env` and fill in:

```env
MONGO_URI=mongodb+srv://youruser:yourpassword@cluster0.abc12.mongodb.net/steelcore?retryWrites=true&w=majority
SMTP_USER=your_gmail@gmail.com
SMTP_PASS=your_gmail_app_password
MAIL_TO=your_email@gmail.com
CLIENT_ORIGIN=http://localhost:5500
```

---

### Step 3 — Gmail App Password

1. Go to https://myaccount.google.com
2. Security → Enable **2-Step Verification**
3. Search **"App Passwords"**
4. Select app: **Mail** → Generate
5. Copy the 16-character password → paste as `SMTP_PASS` in `.env`

---

### Step 4 — Install & Run

```bash
npm install
npm run dev
```

You should see:
```
✅  MongoDB connected: cluster0.abc12.mongodb.net
🚀  Server running at http://localhost:5000
```

---

### Step 5 — Test the API

Open browser → go to: http://localhost:5000

You should see:
```json
{ "status": "ok", "message": "SteelCore API is running." }
```

---

## API Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET | / | Health check |
| POST | /api/contact | Submit contact form |
| GET | /api/contact | View all submissions |
