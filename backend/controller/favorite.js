const Favorite = require("../models/Favorite");

// Add Favorite
const addFavorite = async (req, res) => {
    try {
        const { recipeId } = req.body;

        const existingFavorite = await Favorite.findOne({
            user: req.user.id,
            recipe: recipeId
        });

        if (existingFavorite) {
            return res.status(400).json({
                message: "Recipe already in favorites"
            });
        }

        const favorite = await Favorite.create({
            user: req.user.id,
            recipe: recipeId
        });

        res.status(201).json({
            message: "Added to favorites",
            favorite
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Logged In User Favorites
const getFavorites = async (req, res) => {
    try {
        const favorites = await Favorite.find({
            user: req.user.id
        }).populate("recipe");

        res.json({ favorites });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Remove Favorite
const removeFavorite = async (req, res) => {
    try {
        await Favorite.findOneAndDelete({
            user: req.user.id,
            recipe: req.params.recipeId
        });

        res.json({ message: "Removed from favorites" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addFavorite,
    getFavorites,
    removeFavorite
};