// AUTHENTICATION MIDDLEWARE
// checks whether the user is logged in or not by verifying JWT token

import jwt from "jsonwebtoken";

const isAuthenticated = async (req, res, next) => {
  try {
    const token = req.cookies.token;   // getting token from browser cookies

    // if token is not present, user is not logged in
    if (!token) {
      return res.status(401).json({
        message: "User not Authenticated!",
        success: false,
      });
    }

    const decode = jwt.verify(token, process.env.SECRET_KEY);   // verifying token using secret key

    // if token is invalid or corrupted
    if (!decode) {
      return res.status(401).json({
        message: "Invalid Token!",
        success: false,
      });
    }
    req.id = decode.userId;  // saving logged-in user's id inside req object so it can be used in next controllers
    next();  // move to next middleware/controller
  } catch (error) {
    console.log(error);
  }
};

export default isAuthenticated;