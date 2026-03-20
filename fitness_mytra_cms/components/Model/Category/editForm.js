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
import { toast, ToastContainer } from "react-toastify";
import EditNoteRoundedIcon from "@mui/icons-material/EditNoteRounded";

const EditForm = ({ handleClose, categoryData, handleChange }) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [category, setCategory] = useState(categoryData);

  const handleInputChange = (e) => {
    setCategory({ ...category, [e.target.name]: e.target.value });
  };

  const onSubmit = (data) => {
    data = {
      id: category.id,
      categoryName: data.categoryName,
    };
    console.log("data", data);
    categoryApis
      .updateCategory(data)
      .then((res) => {
        toast.success("Updated Successfully!", {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
        handleChange();
      })
      .catch((err) => {
        toast.error("Unable to edit category!", {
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
                defaultValue={category.categoryName}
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
                <EditNoteRoundedIcon
                  sx={{
                    position: "relative",
                    top: "-2px",
                  }}
                  className="mr-3px"
                />{" "}
                Edit
              </Button>
            </Grid>
          </Grid>
        </Box>
      </form>
    </>
  );
};
export default EditForm;
