import { Box, Modal } from "@mui/material";
import CircularProgress from "@mui/material/CircularProgress";
const AppLoader = ({ open }) => {
  return (
    <Box open={open}>
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
        }}
      >
        <div style={{ position: "absolute", top: "50%", left: "50%" }}>
          <CircularProgress
            variant="indeterminate"
            disableShrink
            sx={{
              color:"inherit",
              animationDuration: "1000ms",
              position: "absolute",
              left: 0,
            }}
            size={40}
            thickness={4}
          />
        </div>
      </div>
    </Box>
  );
};

export { AppLoader };
