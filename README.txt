Online Voting System — Installation & Execution Guide
1️⃣ System Requirements

Install these before starting:

Node.js (v18 or above)
https://nodejs.org

MongoDB Atlas account (cloud database)
https://www.mongodb.com/cloud/atlas



2️⃣ Download Project
cd online-voting-system

3️⃣ Backend Setup
3.1 Install Backend Dependencies
cd backend
npm install

3.2 Create .env File

Inside backend/ create a file named .env

PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/votingdb
JWT_SECRET=your_secret_key


Replace:

<username> → MongoDB username

<password> → MongoDB password

3.3 Start Backend Server
npx nodemon server.js


Expected output:

Server running on port 5000
MongoDB Connected

4️⃣ Create Admin Account (One Time)
node createAdmin.js


Default Admin Credentials:

Username: admin
Password: Admin@123

5️⃣ Frontend Setup
5.1 Install Frontend Dependencies
cd ../frontend
npm install

5.2 Start Frontend
npm start


Frontend runs at:

http://localhost:3000

6️⃣ Login & Usage Order

Open browser → http://localhost:3000

Login as Admin

Approve registered users

Login as:

Voter

Polling Panel

Use respective dashboards

7️⃣ Restart Commands (If Needed)
Restart Backend
cd backend
npx nodemon server.js

Restart Frontend
cd frontend
npm start

8️⃣ Common Checks

Open browser console:

localStorage.getItem("token")
localStorage.getItem("role")


Both must return valid values after login.

✅ Project Ready

If backend shows:

MongoDB Connected


And frontend shows:

Compiled successfully
-------------------------------------------------------------------

👉 Project is running correctly.

STEP 1 — Create Cluster (UI steps)

Go to https://cloud.mongodb.com

Create account / Login

Click Create Cluster

Choose:

Shared (FREE)

AWS / Google Cloud

Create cluster

STEP 2 — Create Database User

Go to Database Access

Click Add New Database User

Create:

Username: voting_admin
Password: ********
Role: Read and write to any database


Save user

STEP 3 — Allow Network Access

Go to Network Access

Click Add IP Address

Select:

Allow Access From Anywhere (0.0.0.0/0)


Save

STEP 4 — Get MongoDB Connection String

Go to Clusters

Click Connect

Choose Connect your application

Copy the connection string:

mongodb+srv://voting_admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority

✅ STEP 5 — Paste This in .env (NOT MongoDB UI)

📄 backend/.env

MONGO_URI=mongodb+srv://voting_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/votingdb
JWT_SECRET=super_secret_key
PORT=5000


👉 Replace:

YOUR_PASSWORD

cluster0.xxxxx

6️⃣ What Happens Automatically (No Manual Work)

When you run:

npx nodemon server.js


Your backend will automatically create:

Databases

votingdb

Collections

users

participants

votes

issues

Documents

When users register, vote, raise issues, etc.

-------------------------------------------------------------
step-by-step React.js installation guide (no extra theory).

✅ STEP 1 — Install Node.js (Required)

React requires Node.js.

Go to 👉 https://nodejs.org

Download LTS version

Install with default settings

Verify installation

Open terminal / command prompt:

node -v
npm -v


You should see version numbers.

✅ STEP 2 — Create React App

Go to the folder where you want your project:

cd path/to/your/workspace


Create React app:

npx create-react-app frontend


⏳ (This may take a few minutes)

✅ STEP 3 — Move into React Project
cd frontend

✅ STEP 4 — Start React Development Server
npm start


✔ Browser opens automatically
✔ App runs on http://localhost:3000

✅ STEP 5 — Install Required Libraries (For Your Project)

Inside frontend folder:

npm install axios react-router-dom jwt-decode

✅ STEP 6 — Verify React is Working

If you see:

Compiled successfully!


React is installed correctly.

🔁 Common Fixes (If Errors Occur)
If npx not found
npm install -g npm

If permission issue (Windows)

Run terminal as Administrator

🧪 Optional Check
npx react-scripts --version
-----------------------------------------------------------
step-by-step Mongoose installation guide (only installation + execution, no theory).

✅ STEP 1 — Go to Backend Folder

Open terminal and navigate to your backend project:

cd backend


(You must see package.json in this folder)

✅ STEP 2 — Install Mongoose

Run:

npm install mongoose


✔ This installs Mongoose and adds it to package.json

✅ STEP 3 — Verify Installation

Check inside package.json:

"dependencies": {
  "mongoose": "^8.x.x"
}


Or run:

npm list mongoose

✅ STEP 4 — Install MongoDB Driver (Auto)

⚠️ No need to install MongoDB driver separately
Mongoose includes it internally.

✅ STEP 5 — Create MongoDB Connection File

📄 backend/config/db.js

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;

✅ STEP 6 — Add MongoDB URI

📄 backend/.env

MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/voting-system


⚠️ Replace:

<username>

<password>

voting-system → your DB name

✅ STEP 7 — Use DB Connection in Server

📄 backend/server.js

require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");

connectDB();

const app = express();
app.use(express.json());

app.listen(5000, () =>
  console.log("Server running on port 5000")
);

✅ STEP 8 — Start Backend Server
npm install
node server.js


or (recommended):

npx nodemon server.js

✅ SUCCESS OUTPUT

You should see:

MongoDB Connected
Server running on port 5000

❌ COMMON ERRORS & FIXES
❌ Cannot find module 'mongoose'

➡️ You are not inside backend folder
✔ Fix:

cd backend
npm install mongoose

❌ MongoNetworkError

➡️ MongoDB Atlas IP not allowed
✔ Fix:

Go to MongoDB Atlas → Network Access

Add IP: 0.0.0.0/0

✅ FINAL CHECKLIST

✔ mongoose installed
✔ .env created
✔ DB connected
✔ Server running

--------------------------------------

To install: npm install -g nodemon

To run: nodemon server.js instead of node server.js