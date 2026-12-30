const express = require('express');
const router = express.Router();
const auth = require("../middleware/auth");

const multer = require("multer");
const path = require("path");

const {
    allRecipe,
    getRecipe,
    addRecipe,
    editRecipe,
    deleteRecipe,
    myRecipes
} = require("../controller/recipe");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

router.get("/", allRecipe);
router.get("/my-recipes", auth, myRecipes);
router.get("/:id", getRecipe);

router.post("/", auth, upload.single("coverImage"), addRecipe);

router.put("/:id", auth, upload.single("coverImage"), editRecipe);
router.delete("/:id", auth, deleteRecipe);

module.exports = router;