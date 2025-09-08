# ⚡ Whisper Backend

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-18-green?logo=node.js" />
  <img src="https://img.shields.io/badge/Express-4-lightgrey?logo=express" />
  <img src="https://img.shields.io/badge/MongoDB-8.6-brightgreen?logo=mongodb" />
  <img src="https://img.shields.io/badge/license-MIT-blue" />
</p>

The **backend API** for the Whisper platform.  
It provides authentication, post management, comments, voting, departments, tags, and email utilities.

---

## 📑 Table of Contents

- [About The Project](#-about-the-project)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Installation](#-installation)
- [Usage](#-usage)
- [Configuration](#-configuration)
- [API Endpoints](#-api-endpoints)
- [Contribution](#-contribution)
- [Roadmap](#-roadmap)
- [License](#-license)
- [Contact](#-contact)
- [Acknowledgments](#-acknowledgments)

---

## 📖 About The Project

This backend powers **Whisper**, providing RESTful APIs with **secure authentication, voting, and content management**.

---

## ✨ Features

- 🔑 JWT Authentication
- 🔐 Google OAuth support
- 📝 CRUD operations for posts, comments, tags
- 🔼 Voting (upvote/downvote)
- ⭐ Save posts
- 📊 Department + Stats APIs
- 📧 Email (verification, reset, welcome)
- 🛡 Centralized error handling

---

## 🏗 Tech Stack

- **Server**: Node.js, Express.js
- **Database**: MongoDB + Mongoose
- **Auth**: JWT, bcrypt, Google OAuth
- **Mailing**: Nodemailer, Mailtrap
- **Middleware**: Multer (uploads), cookie-parser, cors

---

## ⚙️ Installation

```bash
# Clone repository
git clone https://github.com/rushil-b-patel/Whisper-Server.git
cd Whisper-Server

# Install dependencies
npm install

# Setup environment
cp .env.sample .env
# edit .env with DB credentials and secrets

# Fire up the Server
npm run dev
```
