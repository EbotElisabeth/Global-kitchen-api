const recipeService = require('../services/recipeService');

exports.getAllRecipes = async (req, res, next) => {
  try {
    const recipes = await recipeService.getRecipes(req.query.category);
    res.json(recipes);
  } catch (error) {
    next(error);
  }
};

exports.createRecipe = async (req, res, next) => {
  try {
    const recipe = await recipeService.createRecipe(req.body);
    res.status(201).json(recipe);
  } catch (error) {
    next(error);
  }
};

exports.updateRecipe = async (req, res, next) => {
  try {
    const recipe = await recipeService.updateRecipe(req.params.id, req.body);
    res.json(recipe);
  } catch (error) {
    next(error);
  }
};

exports.deleteRecipe = async (req, res, next) => {
  try {
    await recipeService.deleteRecipe(req.params.id);
    res.json({ message: 'Recipe deleted successfully' });
  } catch (error) {
    next(error);
  }
};
