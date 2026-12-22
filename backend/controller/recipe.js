const Recipe = require('../models/recipe');

const allRecipe = async (req,res)=>{
    const recipes = await Recipe.find();
    return res.json({recipes});
}
const getRecipe = async (req,res)=>{
    const recipe = await Recipe.findById(req.params.id);
    return res.json({recipe});
}


const addRecipe = async (req,res)=>{
    const {title, ingredients, instructions, time} = req.body;
    // Logic to add recipe
    if(!title || !ingredients || !instructions) {
       return res.json({message: "Please provide all required fields"});
    }
    const newRecipe = await Recipe.create({title, ingredients, instructions, time});
    return res.json({message: "Recipe added successfully", recipe: newRecipe});
}


const editRecipe = async (req,res)=>{
     const {title, ingredients, instructions, time} = req.body;
    const recipe = await Recipe.findById(req.params.id);
    if(!recipe) {
        return res.json({message: "Recipe not found"});
    }
    if(recipe){
        await Recipe.findByIdAndUpdate(req.params.id, req.body, {new: true});
        return res.json({message: "Recipe updated successfully"});
    }
}
const deleteRecipe = (req,res)=>{
    res.json({message: "delete Recipe"});
}

module.exports = {allRecipe, getRecipe, addRecipe, editRecipe, deleteRecipe};