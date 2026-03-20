import * as React from "react";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import { Box, Typography } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import UpdateForm from "./updateForm";


const UpdateUserGoals = ({ handleClose, handleChange, userData }) => {
  const [open] = React.useState(true);

  const closeModal = () => {
    handleClose(false);
  };

  // Create new firm Modal
  const FitnessModal = styled(Dialog)(({ theme }) => ({
    "& .MuiDialogContent-root": {
      padding: theme.spacing(2),
    },
    "& .MuiDialogActions-root": {
      padding: theme.spacing(1),
    },
  }));

  return (
    <>
      <FitnessModal
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        className="createFirm"
      >
        <Box aria-labelledby="customized-dialog-title">
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "#EDEFF5",
              borderRadius: "3px",
              padding: "10px 10px",
            }}
            className="bg-black"
          >
            <Typography
              id="modal-modal-title"
              variant="h6"
              component="h2"
              sx={{
                fontWeight: "500",
                fontSize: "18px",
              }}
            >
             Update User Goals
            </Typography>

            <IconButton
              aria-label="remove"
              size="small"
              onClick={closeModal}
            >
              <ClearIcon />
            </IconButton>
          </Box>
        </Box>
        <UpdateForm
          handleClose={(e) => handleClose(e)}
          handleChange={handleChange}
          userData={userData}
        />
      </FitnessModal>
    </>
  );
};
export default UpdateUserGoals;
