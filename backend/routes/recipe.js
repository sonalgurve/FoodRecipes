const { allRecipe, getRecipe, addRecipe, editRecipe, deleteRecipe } = require("../controller/recipe");

const express = require('express');
const router =  express.Router();

router.get("/", allRecipe); //all recipe
router.get("/:id", getRecipe) //single recipe
router.post("/", addRecipe) //add 
router.put("/:id", editRecipe) //edit
router.delete("/:id", deleteRecipe) //delete


module.exports = router;