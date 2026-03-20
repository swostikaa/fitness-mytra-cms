import constants from "constants/constants";
import api from "services/api.service";

const diseaseApis = {
  getAllDisease: async function () {
    return await api
      .get(constants.GET_ALL_DISEASE_URI)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
  AddDisease: async function (data) {
    return await api
      .post(constants.ADD_NEW_DISEASE_URI, data)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
  EditDisease: async function (id, data) {
    return await api
      .put(constants.UPDATE_DISEASE_API + "/" + id, data)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
  deleteDisease: async function (id) {
    return await api
      .delete(constants.DELETE_DISEASE_URI + "/" + id)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
};
export default diseaseApis;
