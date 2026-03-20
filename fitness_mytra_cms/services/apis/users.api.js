import constants from "constants/constants";
import api from "services/api.service";

const userApis = {
    getAllUers : async function () {
        return await api
        .get(constants.GET_ALL_USERS)
        .then((response) =>{
            return response;
        })
        .catch((error) =>{
            throw error;
        })
    },
    getAllUsersByDisease : async function (id) {
        return await api
        .get(constants.GET_ALL_USERS_BY_DISEASE + "=" +id )
        .then((response) => {
            return response;
        })
        .catch((error) =>{
            throw error;
        })
    },
};
export default userApis;