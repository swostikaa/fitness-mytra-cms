import Link from "next/link";
import Grid from "@mui/material/Grid";
import { Typography } from "@mui/material";
import { Box } from "@mui/system";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import axios from "axios";
import constants from "constants/constants";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import React, { createContext, useState, useContext, useEffect } from "react";
import cookies from "services/cookie.service";
import { AppLoader } from "common/appLoader";
import { useRouter } from "next/router";
import { useForm, Controller } from "react-hook-form";

export const authContext = createContext({
  user: {
    id: "",
    name: "",
    userName: "",
    email: "",
    isEmailVerified: false,
    enabled: false,
  },
  isAuthenticated: false,
});
const SignInForm = () => {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [loader, setLoader] = useState(false);
  const router = useRouter();

  // useEffect(() => {
  //   if (!cookies.get("isAuthenticated")) {
  //     setLoader(true);
  //   }
  // });

  const user = {
    username: userName,
    password: password,
  };

  const handleLoginSuccess = (accessToken) => {
    authContext.isAuthenticated = true;
    toast.success("Login Successful !", {
      position: toast.POSITION.BOTTOM_RIGHT,
    });
    cookies.set("isAuthenticated", true);
    cookies.set("Authorization", accessToken);
    window.location.reload();
    router.push("/");
  };

  const handleLoginFailure = () => {
    toast.error("Login failed. Please check your credentials!", {
      position: toast.POSITION.BOTTOM_RIGHT,
    });
  };

  const onSubmit = (data) => {
    console.log("login data", data);
    try {
      axios
        .post(constants.LOGIN_URI, data)
        .then((res) => {
          handleLoginSuccess(res.data.accessToken);
        })
        .catch((err) => {
          handleLoginFailure();
        });
    } catch (err) {
      handleLoginFailure();
    }
  };
  return (
    // <>
    //   {loader ? (
    //     <>
    //       <AppLoader />
    //     </>
    //   ) : (
    <>
      <ToastContainer />
      <div className="authenticationBox">
        <Box
          component="main"
          sx={{
            maxWidth: "510px",
            ml: "auto",
            mr: "auto",
            padding: "50px 0 100px",
          }}
        >
          <Grid item xs={12} md={12} lg={12} xl={12}>
            <Box>
              <Box
                component="form"
                noValidate
                onSubmit={handleSubmit(onSubmit)}
              >
                <Box
                  sx={{
                    background: "#fff",
                    padding: "30px 20px",
                    borderRadius: "10px",
                    mb: "20px",
                  }}
                  className="bg-black"
                >
                  <Grid container alignItems="center" spacing={2}>
                    <Grid item xs={12} style={{ margin: 15 }}>
                      <Controller
                        name="username"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: "UserName is required.",
                        }}
                        render={({ field }) => (
                          <TextField
                            required
                            fullWidth
                            id="username"
                            label="Enter Your Name"
                            InputProps={{
                              style: { borderRadius: 8 },
                            }}
                            onChange={(e) => setUserName(e.target.value)}
                            {...field}
                          />
                        )}
                      />
                      {errors.username && (
                        <Typography color="error">
                          {errors.username.message}
                        </Typography>
                      )}
                    </Grid>
                    <Grid item xs={12} style={{ margin: 15 }}>
                      <Controller
                        name="password"
                        control={control}
                        defaultValue=""
                        rules={{
                          required: "Password is required.",
                        }}
                        render={({ field }) => (
                          <TextField
                            required
                            fullWidth
                            name="password"
                            label="Enter Password"
                            type="password"
                            autoComplete="new-password"
                            InputProps={{
                              style: { borderRadius: 8 },
                            }}
                            onChange={(e) => setPassword(e.target.value)}
                            {...field}
                          />
                        )}
                      />
                      {errors.password && (
                        <Typography color="error">
                          {errors.password.message}
                        </Typography>
                      )}
                    </Grid>
                  </Grid>
                </Box>

                <Grid container spacing={2}>
                  <Grid item xs={6} sm={6}>
                    <FormControlLabel
                      control={
                        <Checkbox value="allowExtraEmails" color="primary" />
                      }
                      label="Remember me."
                    />
                  </Grid>
                </Grid>
                <Grid container justifyContent="center" alignItems="center">
                  <Grid item xs={6} sm={6}>
                    <Button
                      color="success"
                      type="submit"
                      variant="contained"
                      fullWidth
                      sx={{
                        mt: 2,
                        textTransform: "capitalize",
                        borderRadius: "8px",
                        fontWeight: "500",
                        fontSize: "16px",
                        padding: "12px 10px",
                      }}
                    >
                      Log In
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Box>
          </Grid>
        </Box>
      </div>
      {/* </>
      )} */}
    </>
  );
};

export default SignInForm;
