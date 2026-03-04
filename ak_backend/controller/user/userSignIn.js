const bcrypt = require("bcryptjs");
const userModel = require("../../models/userModel");
const jwt = require("jsonwebtoken");

async function userSignInController(req, res) {
  try {
    const { email, password } = req.body;

    if (!email) throw new Error("Please provide email");
    if (!password) throw new Error("Please provide password");

    const user = await userModel.findOne({ email });
    if (!user) throw new Error("User not found");

    const checkPassword = await bcrypt.compare(password, user.password);

    if (checkPassword) {
      const tokenData = { _id: user._id, email: user.email };

      const token = jwt.sign(tokenData, process.env.TOKEN_SECRET_KEY, {
        expiresIn: "8h",
      });

      const tokenOption = {
        httpOnly: true,
        secure: false, // set true if using HTTPS
        sameSite: "lax",
        overwrite: true,
      };

      res.cookie("token", token, tokenOption).json({
        message: "Login Successfully!",
        success: true,
        error: false,
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          profilePic: user.profilePic, // ✅ FIXED (was user.image)
        },
      });
    } else {
      throw new Error("Invalid password");
    }
  } catch (err) {
    res.json({
      message: err.message || "Server error",
      error: true,
      success: false,
    });
  }
}

module.exports = userSignInController;
