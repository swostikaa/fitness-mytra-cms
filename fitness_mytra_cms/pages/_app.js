import React from "react";
import "../styles/remixicon.css";
import "react-tabs/style/react-tabs.css";
import "swiper/css";
import "swiper/css/bundle";

// Globals Styles
import "../styles/globals.css";
// Rtl Styles
import "../styles/rtl.css";
// Theme Styles
import theme from "@/styles/theme";
import { ThemeProvider, CssBaseline } from "@mui/material";
import Layout from "@/components/_App/Layout";
import { authContext } from "@/components/Authentication/SignInForm";

function MyApp({ Component, pageProps }) {
  return (
    <>
      {/* <authContext> */}
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </ThemeProvider>
      {/* </authContext> */}
    </>
  );
}

export default MyApp;
