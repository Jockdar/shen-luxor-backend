import userModel from "../models/userModel.js";


// add products to user cart
const addToCart = async (req, res) => {
    try{
        const { userId, itemId, size } = req.body;
        console.log('Add to cart request:', { userId, itemId, size });
        
        if (!userId) {
            return res.json({success: false, message: "User ID is required"});
        }
        
        const userData = await userModel.findById(userId);
        if (!userData) {
            return res.json({success: false, message: "User not found"});
        }
        
        let cartData = userData.cartData || {};
        if(cartData[itemId]){
            if(cartData[itemId][size]){
                cartData[itemId][size] += 1;
            }
            else{
                cartData[itemId][size] = 1;
            }
        }
        else{
            cartData[itemId] = {};
            cartData[itemId][size] = 1;
        }
        await userModel.findByIdAndUpdate(userId, {cartData})
        console.log('Added to cart successfully');
        res.json({success: true, message: "Product added to cart successfully"});
    }
    catch(error){
        console.log('Error adding to cart:', error)
        res.json({success: false, message: error.message});
    }
}


// update user cart
const updateCart = async (req, res) => {
    try{
        const { userId, itemId, size, quantity } = req.body
        console.log('Update cart request:', { userId, itemId, size, quantity });
        
        if (!userId) {
            return res.json({success: false, message: "User ID is required"});
        }
        
        const userData = await userModel.findById(userId);
        if (!userData) {
            return res.json({success: false, message: "User not found"});
        }
        
        let cartData = userData.cartData || {};
        if (!cartData[itemId]) {
            cartData[itemId] = {};
        }
        cartData[itemId][size] = quantity
        
        await userModel.findByIdAndUpdate(userId, {cartData})
        console.log('Cart updated successfully');
        res.json({success: true, message: "Cart updated successfully"});
    }
    catch(error){
        console.log('Error updating cart:', error)
        res.json({success: false, message: error.message});
    }
}

// get user cart
const getUserCart = async (req, res) => {
    try{
        const { userId } = req.body;
        console.log('Get user cart request:', { userId });
        
        if (!userId) {
            return res.json({success: false, message: "User ID is required"});
        }
        
        const userData = await userModel.findById(userId);
        if (!userData) {
            return res.json({success: false, message: "User not found"});
        }
        
        let cartData = userData.cartData || {};
        console.log('Cart data retrieved:', cartData);
        res.json({success: true, cartData: cartData});
    }
    catch(error){
        console.log('Error getting user cart:', error)
        res.json({success: false, message: error.message})
    }
}

export { addToCart, updateCart, getUserCart }