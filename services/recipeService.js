const Recipe = require('../models/Recipe');

const getRecipes = async (category) => {
  const filter = category ? { category } : {};
  return await Recipe.find(filter);
};

const createRecipe = async (data) => {
  if (data.cookingTime <= 0) {
    throw new Error('Cooking time must be positive');
  }
  return await Recipe.create(data);
};

const updateRecipe = async (id, data) => {
  const recipe = await Recipe.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true
  });

  if (!recipe) {
    throw new Error('Recipe not found');
  }

  return recipe;
};

const deleteRecipe = async (id) => {
  const recipe = await Recipe.findByIdAndDelete(id);

  if (!recipe) {
    throw new Error('Recipe not found');
  }

  return recipe;
};

module.exports = {
  getRecipes,
  createRecipe,
  updateRecipe,
  deleteRecipe
};
