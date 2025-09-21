const express = require("express");
const bcrypt = require("bcrypt");
const saltRound = 10;
const pepper = "mySecretPassword";

const app = express();
app.use(express.json());

const users = [];

async function registration(username, password) {
  const pepperedPassword = pepper + password;
  const hash = await bcrypt.hash(pepperedPassword, saltRound);
  users.push({ username, hash });
  return "User Registered";
}

async function login(username, password) {
  const user = users.find((u) => u.username === username);
  if (!user) throw new Error("User not found");
  const pepperedPassword = pepper + password;
  return await bcrypt.compare(pepperedPassword, user.hash);
}

(async function () {
  try {
    const registered = await registration("rohit", "qwerty");
    console.log(registered);
    console.log("Users:", users);

    const loggedIn = await login("rohit", "qwerty");
    console.log("Login success:", loggedIn);
  } catch (err) {
    console.error("Error:", err.message);
  }
})();
