const express = require("express");
const bodyParser = require("body-parser");
require("dotenv").config();

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

// Accounts
const accounts = {
  instagram: [
    {
      username: process.env.INSTAGRAM_ACC1_USER,
      login: process.env.INSTAGRAM_ACC1_LOGIN,
      password: process.env.INSTAGRAM_ACC1_PASS
    }
  ],
  facebook: [
    {
      username: process.env.FACEBOOK_ACC1_USER,
      login: process.env.FACEBOOK_ACC1_LOGIN,
      password: process.env.FACEBOOK_ACC1_PASS
    }
  ],
  pubg: [
    {
      username: process.env.PUBG_ACC1_USER,
      facebook: process.env.PUBG_ACC1_FB,
      email: process.env.PUBG_ACC1_EMAIL,
      phone: process.env.PUBG_ACC1_PHONE
    }
  ],
  google: [
    {
      username: process.env.GOOGLE_ACC1_USER,
      login: process.env.GOOGLE_ACC1_LOGIN,
      password: process.env.GOOGLE_ACC1_PASS
    }
  ]
};

// Login sahifasi
app.get("/", (req, res) => {
  res.render("login");
});

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username === process.env.APP_LOGIN && password === process.env.APP_PASSWORD) {
    res.redirect("/home");
  } else {
    res.send("❌ Noto'g'ri login yoki parol");
  }
});

// Home sahifasi
app.get("/home", (req, res) => {
  res.render("home");
});

// Instagram
app.get("/instagram", (req, res) => {
  res.render("instagram", { accounts: accounts.instagram });
});

// Facebook
app.get("/facebook", (req, res) => {
  res.render("facebook", { accounts: accounts.facebook });
});

// PUBG
app.get("/pubg", (req, res) => {
  res.render("pubg", { accounts: accounts.pubg });
});

// Google
app.get("/google", (req, res) => {
  res.render("google", { accounts: accounts.google });
});

// Account tafsilotlari
app.get("/account/:app/:id", (req, res) => {
  const { app, id } = req.params;
  const account = accounts[app][id];
  res.render("account-details", { app, account });
});

// Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
