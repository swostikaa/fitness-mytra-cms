import React, { createContext, useState, useEffect } from "react";
import SignInForm from "../Authentication/SignInForm";
import axios from "axios";
import constants from "constants/constants";
import { AppLoader } from "common/appLoader";

const authContentDefaults = {
  user: {
    id: "",
    name: "",
    userName: "",
    email: "",
    isEmailVerified: false,
    enabled: false,
  },
  onLogin: () => {},
  onLogout: () => {},
  isAuthenticated: false,
};

export const authContext = createContext(authContentDefaults);

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setAuthentication] = useState(
    authContentDefaults.isAuthenticated
  );

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (userData) {
      setUser(JSON.parse(userData));
      setAuthentication(true);
    }
    setIsLoading(false);
  }, []);

  const getUserHandler = () => {
    axios
      .post(constants.LOGIN_URI, user)
      .then((response) => {
        console.log(response.data);
        setAuthentication(true);
      })
      .finally(() => {
        setIsLoading(false); // Mark the loading as complete after the API call
      });
  };

  const fetchInitialApis = () => {
    getUserHandler();
  };

  useEffect(() => {
    fetchInitialApis(); // Call the function here to trigger the API call
  }, []);

  const loginHandler = (userData) => {
    setAuthentication(true);
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logoutHandler = () => {
    setAuthentication(false);
    setUser(authContentDefaults.user);
    localStorage.removeItem("user");
  };

  if (isLoading) {
    return <AppLoader />;
  }

  return (
    <authContext.Provider
      value={{
        user,
        onLogin: loginHandler,
        onLogout: logoutHandler,
        isAuthenticated,
      }}
    >
      {user ? children : <SignInForm />}
    </authContext.Provider>
  );
};

export default AuthProvider;
