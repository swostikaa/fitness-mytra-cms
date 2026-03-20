import * as React from "react";
import IconButton from "@mui/material/IconButton";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import { Box, Typography } from "@mui/material";
import ClearIcon from "@mui/icons-material/Clear";
import AddForm from "./addForm";

const AddUnit = ({ handleClose, handleChange }) => {
  const [open] = React.useState(true);

  const handleClickClose = () => {
    handleClose(false);
  };

  // Create new firm Modal
  const DigiModal = styled(Dialog)(({ theme }) => ({
    "& .MuiDialogContent-root": {
      padding: theme.spacing(2),
    },
    "& .MuiDialogActions-root": {
      padding: theme.spacing(1),
    },
    '& .MuiDialog-paper': {
      maxWidth: '800px', 
      width: '100%',    
  },
  }));
  return (
    <>
      <DigiModal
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
              borderRadius: "8px",
              padding: "5px 5px",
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
              Add New Unit
            </Typography>
            <IconButton
              aria-label="remove"
              size="small"
              onClick={handleClickClose}
            >
              <ClearIcon />
            </IconButton>
          </Box>
          {/* <AddTemplateForm handleClose = {(e) =>{handleClose(e)}} handleChange = {handleChange} allFirm={allFirm}/> */}
          <AddForm
            handleClose={(e) => {
              handleClose(e);
            }}
            handleChange={handleChange}
          />
        </Box>
      </DigiModal>
    </>
  );
};
export default AddUnit;
