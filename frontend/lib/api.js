import axios from "axios";

const BASE_URL = "http://localhost:8000";

export const recommendRecipes = (ingredients) =>
  axios.post(`${BASE_URL}/recommend-recipes`, { ingredients });

export const selectRecipe = (recipe) =>
  axios.post(`${BASE_URL}/select-recipe`, recipe);

export const chatAPI = (data) =>
  axios.post(`${BASE_URL}/chat`, data);