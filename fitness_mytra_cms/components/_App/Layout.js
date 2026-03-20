import React, { useState, useContext, useEffect } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import LeftSidebar from "@/components/_App/LeftSidebar";
import TopNavbar from "@/components/_App/TopNavbar";
import Footer from "@/components/_App/Footer";
import SignInForm, { authContext } from "../Authentication/SignInForm";
import cookies from "services/cookie.service";
const Layout = ({ children }) => {
  const router = useRouter();
  const [active, setActive] = useState(false);
  const auth = useContext(authContext);
  const [isAuthenticated, setIsAuthenticated] = useState(auth.isAuthenticated);

  useEffect(() => {
    if (cookies.get("isAuthenticated")) {
      setIsAuthenticated(true);
    }
  }, [auth.isAuthenticated]);

  const toogleActive = () => {
    setActive(!active);
  };

  return (
    <>
      <Head>
        <title>FitnessMytra</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>

      {isAuthenticated ? (
        <div className={`main-wrapper-content ${active && "active"}`}>
          {!(
            router.pathname === "/authentication/sign-in" ||
            router.pathname === "/authentication/forgot-password" ||
            router.pathname === "/authentication/confirm-mail" ||
            router.pathname === "/authentication/logout"
          ) && (
            <>
              <TopNavbar toogleActive={toogleActive} />

              <LeftSidebar toogleActive={toogleActive} />
            </>
          )}

          <div className="main-content">
            {children}
            {!(
              router.pathname === "/authentication/sign-in" ||
              router.pathname === "/authentication/forgot-password" ||
              router.pathname === "/authentication/confirm-mail" ||
              router.pathname === "/authentication/logout"
            ) && <Footer />}
          </div>
        </div>
      ) : (
        <SignInForm />
      )}
    </>
  );
};

export default Layout;
