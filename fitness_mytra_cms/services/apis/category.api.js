import constants from "constants/constants";
import api from "services/api.service";

const categoryApis = {
  getAllCategory: async function () {
    return await api
      .get(constants.GET_ALL_CATEGORY)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
  addCategory: async function (data) {
    return await api
      .post(constants.ADD_CATEGORY, data)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
  updateCategory: async function (data) {
    return await api
      .put(constants.UPDATE_CATEGORY + "/" + data.id, data)
      .then((res) => {
        return res;
      })
      .catch((err) => {
        throw err;
      });
  },
  deleteCategory: async function (id) {
    return await api
      .delete(constants.DELETE_CATEGORY + "/" + id)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
};
export default categoryApis;
