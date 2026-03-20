import constants from "constants/constants";
import api from "services/api.service";

const unitApis = {
  getUnitById: async function (id) {
    return await api
      .get(constants.GET_ALL_UNIT_BYID + "/" + id)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
  addUnit: async function (payload) {
    return await api
      .post(constants.ADD_NEW_UNIT, payload)
      .then((res) => {
        return res;
      })
      .catch((err) => {
        throw err;
      });
  },
  editUnit: async function (id, payload) {
    return await api
      .put(constants.UPDATE_UNIT_URI + "/"+ id, payload)
      .then((res) => {
        return res;
      })
      .catch((err) => {
        throw err;
      });
  },
  deleteUnit: async function (id) {
    return await api
      .delete(constants.ADD_NEW_UNIT + "/"+ id)
      .then((res) => {
        return res;
      })
      .catch((err) => {
        throw err;
      });
  },
};
export default unitApis;
