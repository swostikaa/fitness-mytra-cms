import * as React from "react";
import { Box, MenuItem, Select, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import AddIcon from "@mui/icons-material/Add";
import ClearIcon from "@mui/icons-material/Clear";
import { useState } from "react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import categoryApis from "services/apis/category.api";
import measurementsApis from "services/apis/measurements.api";

const AddForm = ({ handleClose, handleChange }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [measurements, setMeasurements] = useState({});

  const handleInputChange = (e) => {
    setMeasurements({ ...measurements, [e.target.name]: e.target.value });
  };

  const onSubmit = (data) => {
    measurementsApis
      .addMeasurements(data)
      .then((res) => {
        handleChange();
      })
      .catch((err) => {})
      .finally(() => {
        handleClose();
      });
  };
  return (
    <>
      <form
        component="form"
        method="post"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
      >
        <Box
          sx={{
            background: "#fff",
            padding: "20px 20px",
            borderRadius: "8px",
          }}
          className="dark-BG-101010"
        >
          <Grid container alignItems="center" spacing={2}>
            <Grid item xs={12} md={12} lg={6}>
              <Typography
                as="h5"
                sx={{
                  fontWeight: "500",
                  fontSize: "14px",
                  mb: "12px",
                }}
              >
                Measurement Type
              </Typography>

              <TextField
                placeholder="measurement type"
                autoComplete="name"
                name="type"
                required
                fullWidth
                id="name"
                autoFocus
                {...register("type", {
                  required: "measurement type is required",
                })}
                error={!!errors.type}
                helperText={errors.type?.message}
                onChange={(e) => {
                  handleInputChange(e);
                }}
              />
            </Grid>

            <Grid item xs={12} textAlign="end">
              <Button type="submit" variant="contained" sx={{}}>
                <AddIcon
                  sx={{
                    position: "relative",
                    top: "-2px",
                  }}
                  className="mr-3px"
                />{" "}
                Create
              </Button>
            </Grid>
          </Grid>
        </Box>
      </form>
    </>
  );
};
export default AddForm;
