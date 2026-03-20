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
import { toast } from "react-toastify";

const AddCategoryForm = ({ handleClose, handleChange }) => {
  const {
    register,
    handleSubmit,
    clearErrors,
    setValue,
    formState: { errors },
  } = useForm();
  const [category, setCategory] = useState({});

  const handleInputChange = (e) => {
    setCategory({ ...category, [e.target.name]: e.target.value });
  };

  const onSubmit = (data) => {
    categoryApis
      .addCategory(data)
      .then((res) => {
        toast.success("Added Successfully !", {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
        handleChange();
      })
      .catch((err) => {
        toast.error("coundn't add category", {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
      })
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
                Category Name
              </Typography>

              <TextField
                placeholder="category name"
                autoComplete="name"
                name="categoryName"
                required
                fullWidth
                id="name"
                autoFocus
                {...register("categoryName", {
                  required: "Category name is required",
                })}
                error={!!errors.categoryName}
                helperText={errors.categoryName?.message}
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
export default AddCategoryForm;
