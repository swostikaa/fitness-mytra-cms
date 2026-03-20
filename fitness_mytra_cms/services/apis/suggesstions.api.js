import constants from "constants/constants";
import api from "services/api.service";

const sugstnApi = {
    getAllSuggestions : async function (){
        return await api
        .get(constants.GET_ALL_SUGGESSTIONS)
        .then((response) =>{
            return response;
        })
        .catch((error) =>{
            throw error;
        })
    },
    addSuggestions : async function (payload){
        return await api
        .post(constants.ADD_SUGGESTIONS, payload)
        .then((response) =>{
            return response;
        })
        .catch((error) =>{
            throw error; 
        })
    },
    getSuggestionsById : async function (id) {
        return await api
        .get(constants.GET_BY_ID, id)
        .then((response) => {
            return response;
        })
        .catch((error) =>{
            throw error;
        })
    },
};
export default sugstnApi;