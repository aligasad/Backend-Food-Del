import jwt from "jsonwebtoken";

const authMiddleware = (req, resp, next) => {
  const { token } = req.headers;
  if (!token) {
    return resp.json({
      success: false,
      message: "Not Authorized login again!",
    });
  }
  try {
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);
    if (!req.body) {
      req.body = {};
    }
    req.body.userId = token_decode.id;
    next();
  } catch (error) {
    console.log(error);
    resp.json({ success: false, message: "Error Middleware" });
  }
};

export default authMiddleware;

// NOTE: This middleware will basically take the token and converted in the userID,
// using that userID add, remove and get the data from the cart.

//ab isi "userID"  ka use hum cartController me krenge
