import userModel from "../models/userModel.js";

//  add items to user cart
const addToCart = async (req, resp) => {
  try {
    let userData = await userModel.findById(req.body.userId);
    let cartData = await userData.cartData;
    if (!cartData[req.body.itemId]) {
      cartData[req.body.itemId] = 1;
    } else {
      cartData[req.body.itemId] += 1;
    }
    await userModel.findByIdAndUpdate(req.body.userId, { cartData }); // this statement update the cartData in dataBAse
    resp.json({ success: true, message: "Added to Cart" });
  } catch (error) {
    console.log(error);
    resp.json({ success: false, message: "Error addToCart" });
  }
};

// remove items from user cart
const removeFromCart = async (req, resp) => {
  try {
    let userData = await userModel.findById(req.body.userId);
    let cartData = await userData.cartData;
    if (cartData[req.body.itemId] > 0) {
      cartData[req.body.itemId] -= 1;
    }
    await userModel.findByIdAndUpdate(req.body.userId, { cartData });
    resp.json({ success: true, message: "Remove From Cart" });
  } catch (error) {
    console.log(error);
    resp.json({ success: false, message: "Error removeFromCart" });
  }
};

// fetch user cart data
const getCartData = async (req, resp) => {
  try {
    let userData = await userModel.findById(req.body.userId);
    let cartData = await userData.cartData;

    resp.json({ success: true, cartData });
  } catch (error) {
    resp.json({ success: true, message: "Error getCartData" });
  }
};

export { addToCart, removeFromCart, getCartData };

//
