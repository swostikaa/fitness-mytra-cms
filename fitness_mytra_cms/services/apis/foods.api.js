import { Category } from "@mui/icons-material";
import constants from "constants/constants";
import api from "services/api.service";

const foodApis = {
  getAllFoods: async function () {
    return await api
      .get(constants.GET_ALL_FOODS)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
  getAllFoodsByCategory: async function (category) {
    return await api
      .get(constants.GET_ALLFOODS_BY_CATEGORY, Category)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
  getAllFoodsById: async function (id) {
    return await api
      .get(constants.GET_ALL_FOOD_BY_ID, id)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
  addFoods: async function (foods) {
    return await api
      .post(constants.ADD_FOOD, foods)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
  updateFoods: async function (food) {
    return await api
      .put(constants.UPDATE_FOOD + "/" + food.id, food)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
  deleteFoods: async function (id) {
    return await api
      .delete(constants.DELETE_FOOD + "/" + id)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
  getFoodByKeyword: async function (key) {
    return await api
      .get(constants.FOOd_BY_KEYWORD, key)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
};
export default foodApis;
