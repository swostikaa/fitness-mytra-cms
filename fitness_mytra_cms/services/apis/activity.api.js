import constants from "constants/constants";
import api from "services/api.service";

const activityApis = {
    getAllActivity : async function (){
        return await api
        .get(constants.GET_ALL_ACTIVITY)
        .then((response) =>{
            return response;
        })
        .catch((error) =>{
            throw error;
        })
    },
    addActivity : async function (){
        return await api
        .post(constants.ADD_ACITVITY)
        .then((response) =>{
            return response;
        })
        .catch((error) =>{
            throw error;
        })
    },
    deleteActivity : async function (id) {
        return await api
        .delete(constants.DELETE_ACTIVITY, id)
        .then((response) =>{
            return response;
        })
        .catch((error) =>{
            throw error;
        })
    },
};
export default activityApis;