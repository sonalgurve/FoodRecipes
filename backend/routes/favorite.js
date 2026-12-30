const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
    addFavorite,
    getFavorites,
    removeFavorite
} = require("../controller/favorite");

router.post("/", auth, addFavorite);
router.get("/", auth, getFavorites);
router.delete("/:recipeId", auth, removeFavorite);

module.exports = router;