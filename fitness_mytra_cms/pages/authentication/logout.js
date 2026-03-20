import { Typography } from "@mui/material";
import { Box } from "@mui/system";
import Button from "@mui/material/Button";
import { useEffect } from "react";
import { authContext } from "@/components/Auth/AuthProvider";
import { useContext } from "react";
export default function Logout() {
  const { onLogout } = useContext(authContext);
  useEffect(() => {
    onLogout();
  });
  return (
    <>
      <div className="authenticationBox">
        <Box
          component="main"
          sx={{
            padding: "70px 0 100px",
          }}
        >
          <Box
            sx={{
              background: "#fff",
              padding: "30px 20px",
              borderRadius: "10px",
              maxWidth: "510px",
              ml: "auto",
              mr: "auto",
              textAlign: "center",
            }}
            className="bg-black"
          >
            <Typography as="h1" fontSize="20px" fontWeight="500" mb={5}>
              Logged Out
            </Typography>

            <Typography>Thank you for joining with fitnessmytra</Typography>

            <Button
              href="/authentication/sign-in/"
              variant="contained"
              sx={{
                mt: 3,
                textTransform: "capitalize",
                borderRadius: "8px",
                fontWeight: "500",
                fontSize: "16px",
                padding: "12px 10px",
                width: "100px",
                backgroundColor: "green", 
                color: "white", 
                display: "flex", 
                justifyContent: "center", 
              }}
            >
              Log In
            </Button>
          </Box>
        </Box>
      </div>
    </>
  );
}
