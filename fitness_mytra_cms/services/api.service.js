import axios from "axios";
import cookies from "./cookie.service";

const api = {
  /**
   * a common get function to handle get requests
   */
  // async setAuthToken() {
  //   const token = cookies.get("accessToken");
  //     axios.defaults.headers.common["Content-Type"] = "application/json";
  //     axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  //     axios.defaults.headers.common["Accept"] = "*/*";
  //     axios.defaults.headers.common["Accept-Encoding"] = "gzip, deflate, br";
  //     axios.defaults.headers.common["Connection"] = "keep-alive";
  // },
  async get(url) {
    const token = cookies.get("Authorization");
    try {
      const response = await axios.get(url, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept-Encoding': 'gzip, deflate, br',
          'Accept': '*/*',
        },
      });
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * a common get function with params to handle get requests
   */
  async getWithParams(url, params) {
    return await axios
      .get(url, {
        params: { ...params },
      })
      .then((resp) => {
        return resp;
      })
      .catch(async (err) => {
        throw err.request;
      });
  },

  /**
   * a common post function to handle post requests
   */
  async post(url, payload) {
    const token = cookies.get("Authorization");
    try {
      const response = await axios.post(url, payload, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept-Encoding': 'gzip, deflate, br',
          'Accept': '*/*',
        },
      });
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * a common delete function to handle delete requests
   */
  async delete(url) {
    const token = cookies.get("Authorization");
    try {
      const response = await axios.delete(url, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept-Encoding': 'gzip, deflate, br',
          'Accept': '*/*',
        },
      });
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * a common put function to handle put requests
   */
  async put(url, payload) {
    const token = cookies.get("Authorization");
    try {
      const response = await axios.put(url, payload, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Accept-Encoding': 'gzip, deflate, br',
          'Accept': '*/*',
        },
      });
      return response;
    } catch (error) {
      throw error;
    }
  },
};

export default api;
