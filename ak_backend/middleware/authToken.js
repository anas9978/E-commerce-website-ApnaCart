const jwt = require("jsonwebtoken");

async function authToken(req, res, next) {
  try {
    const token = req.cookies?.token;
    console.log("token", token);

    if (!token) {
      return res.json({
        message: "Please Login",
        error: true,
        success: false,
      });
    }

    jwt.verify(token, process.env.TOKEN_SECRET_KEY, function (err, decoded) {
      if (err) {
        console.log("JWT verify error:", err);
        return res.json({
          message: "Invalid or expired token",
          error: true,
          success: false,
        });
      }

      console.log("decoded", decoded);
     
      req.userId = decoded?._id;


      next();
    });
  } catch (err) {
    return res.status(500).json({
      message: err.message || err,
      data: [],
      error: true,
      success: false,
    });
  }
}

module.exports = authToken;
