import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import Card from "@mui/material/Card";
import { Typography } from "@mui/material";
import axios from "axios";
import categoryApis from "services/apis/category.api";
import measurementsApis from "services/apis/measurements.api";

const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const DeleteMeasurements = ({
  handleClose,
  measurementsData,
  handleChange,
}) => {
  const [open] = React.useState(true);
  const [measurements] = React.useState(measurementsData);

  const closeModal = () => {
    handleClose(false);
  };

  const handleDelete = () => {
    measurementsApis
      .deleteMeasurements(measurements.id)
      .then((res) => {
        handleChange();
      })
      .catch((err) => {
        console.log("error getting delete measurement", err);
      })
      .finally(() => {
        handleClose();
      });
  };

  return (
    <Card
      sx={{
        boxShadow: "none",
        borderRadius: "10px",
        p: "25px",
        mb: "15px",
      }}
    >
      <Dialog
        open={open}
        TransitionComponent={Transition}
        keepMounted
        onClose={handleClose}
        aria-describedby="alert-dialog-slide-description"
      >
        <div className="bg-black">
          <DialogTitle>{"Are you sure, you want to delete user?"}</DialogTitle>

          <DialogContent>
            <DialogContentText id="alert-dialog-slide-description">
              {measurements.type}
            </DialogContentText>
          </DialogContent>

          <DialogActions>
            <Button onClick={closeModal} color="primary">
              Cancel
            </Button>
            <Button onClick={handleDelete} color="danger">
              OK
            </Button>
          </DialogActions>
        </div>
      </Dialog>
    </Card>
  );
};
export default DeleteMeasurements;
