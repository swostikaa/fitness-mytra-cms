import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Slide from "@mui/material/Slide";
import Card from "@mui/material/Card";
import unitApis from "services/apis/unit.api";

const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

const DeleteUnit = ({ handleClose, handleChange, unitData }) => {
    const [open] = React.useState(true);
    const [data] = React.useState(unitData);

    const closeModal = () => {
        handleClose(false);
    };

    const handleDelete = () => {
        unitApis.deleteUnit(unitData.id)
            .then((res) => {
                handleChange();
            })
            .catch((err) => { })
            .finally(() => {
                closeModal();
            })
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
                    <DialogTitle>
                        {"Are you sure, you want to delete suggesstion?"}
                    </DialogTitle>

                    <DialogContent>
                        <DialogContentText id="alert-dialog-slide-description">
                            unit data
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
export default DeleteUnit;
