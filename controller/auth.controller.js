const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../models");

module.exports = {
  // Render login page
  showLogin: (req, res) => {
    res.render("auth/authentication", {
      title: "Authentication",
      error: null,
      success: null,
    });
  },

  // Handle login form submission (EJS Form)
  login: async (req, res) => {
    try {
      const { name, password } = req.body;

      const user = await db.User.findOne({ name });
      if (!user) {
        return res.render("auth/authentication", {
          title: "Authentication",
          error: "Authentication failed.",
          success: null,
        });
      }

      const isValid = await bcryptjs.compare(password, user.key);

      if (!isValid) {
        return res.render("auth/authentication", {
          title: "Authentication",
          error: "Authentication failed.",
          success: null,
        });
      }

      const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        {
          expiresIn: "1h",
        }
      );

      // Set token in cookie
      res.cookie("token", token, { httpOnly: true, maxAge: 3600000 }); // 1 hour
      // Redirect to items page after successful login
      res.redirect('/');
    } catch (error) {
      res.render("auth/authentication", {
        title: "Authentication",
        error: error.message,
        success: null,
      });
    }
  },

  //Api login
  signin: async (req, res) => {
    try {
      // get data from request body
      const { name, key } = req.body;

      const user = await db.User.findOne({ name });
      if (!user) {
        return res.status(404).json({
          message: "Authentication failed.",
          token: null,
        });
      }

      const isValid = await bcryptjs.compare(key, user.key);

      if (!isValid) {
        return res.status(401).json({
          message: "Authentication failed.",
          token: null,
        });
      }

      const token = jwt.sign(
        { id: user._id },
        process.env.JWT_SECRET,
        {
          expiresIn: "1h",
        }
      );

      res.status(200).json({
        message: "Authentication successful",
        token: token,
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
        token: null
      });
    }
  },
};
