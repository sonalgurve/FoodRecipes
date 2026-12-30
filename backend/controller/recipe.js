const Recipe = require('../models/recipe');

const allRecipe = async (req,res)=>{
    const recipes = await Recipe.find();
    return res.json({recipes});
}
const getRecipe = async (req,res)=>{
    const recipe = await Recipe.findById(req.params.id);
    return res.json({recipe});
}


const addRecipe = async (req, res) => {
    const { title, ingredients, instructions, time } = req.body;

    if (!title || !ingredients || !instructions) {
        return res.json({ message: "Please provide all required fields" });
    }

    const newRecipe = await Recipe.create({
        title,
        ingredients,
        instructions,
        time,
        coverImage: req.file ? req.file.filename : "",
         user: req.user.id
    });

    
    return res.json({
        message: "Recipe added successfully",
        recipe: newRecipe
    });
};

const myRecipes = async (req, res) => {
    const recipes = await Recipe.find({
        user: req.user.id
    });

    return res.json({ recipes });
};

const editRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({
                message: "Recipe not found"
            });
        }

        // Check recipe owner
        if (recipe.user.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You cannot edit someone else's recipe"
            });
        }

        const { title, ingredients, instructions, time } = req.body;

        recipe.title = title;
        recipe.ingredients = ingredients;
        recipe.instructions = instructions;
        recipe.time = time;

        // Update image only if new image is uploaded
        if (req.file) {
            recipe.coverImage = req.file.filename;
        }

        await recipe.save();

        return res.json({
            message: "Recipe updated successfully",
            recipe
        });

    } catch (error) {
        return res.status(500).json({
            message: "Recipe update failed",
            error: error.message
        });
    }
}

const deleteRecipe = async (req, res) => {
    try {
        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({
                message: "Recipe not found"
            });
        }

        // Only recipe owner can delete
        if (recipe.user.toString() !== req.user.id) {
            return res.status(403).json({
                message: "You cannot delete someone else's recipe"
            });
        }

        await Recipe.findByIdAndDelete(req.params.id);

        return res.json({
            message: "Recipe deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Delete failed"
        });
    }
};

module.exports = {allRecipe, getRecipe, addRecipe, editRecipe, deleteRecipe,myRecipes};