import constants from "constants/constants";
import api from "services/api.service";

const measurementsApis = {
  getAllMeasurements: async function () {
    return await api
      .get(constants.GET_ALL_MEASUREMENTS)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
  addMeasurements: async function (data) {
    return await api
      .post(constants.SAVE_MEASUREMENTS, data)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        throw error;
      });
  },
  deleteMeasurements : async function (id){
    return await api
    .delete(constants.DELETE_MEASUREMENTS_API + "/" + id)
    .then((res) =>{
      return response;
    })
    .catch((err) =>{
      throw err;
    });
  },
  editMeasurements : async function (data) {
    return await api
    .put(constants.EDIT_MEASUREMENTS_API + "/" + data.id, data)
    .then((res) =>{
      return res;
    })
    .catch((err) =>{
      throw err;
    });
  },
};
export default measurementsApis;
