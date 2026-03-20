// eslint-disable-next-line import/no-anonymous-default-export
export default {
  LOGIN_URI: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/auth/login",

  // users apis
  GET_ALL_USERS: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/user/allusers",
  GET_ALL_USERS_BY_DISEASE:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL +
    "/user/total-users/disease?diseaseId",

  //suggesstions
  GET_ALL_SUGGESSTIONS:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/suggestion",
  ADD_SUGGESTIONS:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/suggestion",
  GET_BY_ID: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/suggestion/findbyid",

  //food
  GET_ALL_FOODS: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/food/allFoods",
  GET_ALLFOODS_BY_CATEGORY:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/food/allfoodbycategory",
  GET_ALL_FOOD_BY_ID:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/food/foodbyid",
  ADD_FOOD: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/food/save",
  UPDATE_FOOD: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/food/update",
  DELETE_FOOD: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/food/delete",
  FOOd_BY_KEYWORD:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/food/allfoodsbykeyword",

  //doctors
  GET_ALL_DOCTOR:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/doctor/getalldoctors",
  ADD_DOCTOR: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/doctor/addoctor",
  GET_DOCTOR_BYID:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/doctor/doctorbyid",
  UPDATE_DOCTOR:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/doctor/editdoctor",
  DELETE_DOCTOR:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/doctor/deletedoctor",

  //activity
  GET_ALL_ACTIVITY: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/activity/all",
  ADD_ACITVITY: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/activity/add",
  DELETE_ACTIVITY:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/activity/delete",

  //workout
  GET_WORKOUT_BYID: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/workout/id",
  SAVE_WORKOUT: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/workout/save",
  SEARCH_WORKOUT_BYNAME:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/workout/search",
  DELETE_WORKOUT: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/workout/delete",

  //unit
  GET_ALL_UNIT: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/unit/all",
  SAVE_UNIT:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/suggesstion/admin/save/unit",
  GET_UNIT_BYID: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/unit/nitbyid",

  //measurements
  GET_ALL_MEASUREMENTS:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/measurement/all",
  SAVE_MEASUREMENTS:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/measurement/save",
  DELETE_MEASUREMENTS_API:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/measurement/delete",
  EDIT_MEASUREMENTS_API:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/measurement/edit",

  //catergory
  GET_ALL_CATEGORY: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/category/all",
  ADD_CATEGORY: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/category/save",
  UPDATE_CATEGORY:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/category/update",
  DELETE_CATEGORY:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/category/delete",
  GET_CATEGORY_BYID: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/category/id",

  //disease
  GET_ALL_DISEASE_URI:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/disease/all",
  ADD_NEW_DISEASE_URI:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/disease/save",
  DELETE_DISEASE_URI:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/disease/delete",
  UPDATE_DISEASE_API:
    process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/disease/update",

  // unit
  GET_ALL_UNIT_BYID: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/unit/all",
  ADD_NEW_UNIT: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/unit/save",
  UPDATE_UNIT_URI: process.env.NEXT_PUBLIC_REACT_APP_BASEURL + "/unit/update",
};
