import * as React from "react";
import { Box, MenuItem, Select, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import AddIcon from "@mui/icons-material/Add";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import Autocomplete from "@mui/material/Autocomplete";
import UploadFile from "common/uploadFile";
import { useForm } from "react-hook-form";
import sugstnApi from "services/apis/suggesstions.api";

const AddForm = ({ handleClose, handleChange }) => {
  const [sugnData, setSugnData] = useState({});
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm();
  const [selectedFile, setSelectedFile] = useState(null);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    setTemplate({ ...template, [e.target.name]: e.target.value });
  };

  const changeHandler = (file) => {
    sugnData.thumbnail = file;
    setSelectedFile(file);
    if (event.target.files && event.target.files[0]) {
      setImage(URL.createObjectURL(event.target.files[0]));
    }
  };

  const onSubmit = (data) => {
    // console.log("data", data);
    setLoading(true);
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("thumbnail", sugnData.thumbnail);
    data.thumbnail = sugnData.thumbnail;
    console.log("form data before call", data);
    sugstnApi
      .addSuggestions(data)
      .then((res) => {
        console.log(res.data);
      })
      .catch((err) => {
        console.log("err occured", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <>
      <form
        component="form"
        method="post"
        noValidate
        onSubmit={handleSubmit(onSubmit)}
        // onSubmit={(e) => handleSubmit(e)}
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
                Suggestion Image
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <UploadFile
                  name="image"
                  onChange={changeHandler}
                  value={selectedFile}
                ></UploadFile>
              </Box>
            </Grid>
            <Grid item xs={12} md={12} lg={6}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <img
                  src={image}
                  alt="Suggn"
                  width={50}
                  className="borderRadius10"
                />
              </Box>
            </Grid>

            <Grid item xs={12} md={12} lg={6}>
              <Typography
                as="h5"
                sx={{
                  fontWeight: "500",
                  fontSize: "14px",
                  mb: "12px",
                }}
              >
                Title
              </Typography>

              <TextField
                placeholder="title"
                autoComplete="name"
                name="name"
                required
                fullWidth
                onChange={(e) => {
                  handleInputChange(e);
                }}
                {...register("title", { required: "Title is required" })}
                error={!!errors.title}
                helperText={errors.title?.message}
              />
            </Grid>

            <Grid item xs={12} md={12} lg={6}>
              <Typography
                as="h5"
                sx={{
                  fontWeight: "500",
                  fontSize: "14px",
                  mb: "12px",
                }}
              >
                Description
              </Typography>
              <TextField
                placeholder="description"
                name="description"
                fullWidth
                autoFocus
                onChange={(e) => {
                  handleInputChange(e);
                }}
                {...register("description", {
                  required: "Description is required",
                })}
                error={!!errors.description}
                helperText={errors.description?.message}
              />
            </Grid>
            <Grid item xs={12} textAlign="end">
              <Button
                type="submit"
                variant="contained"
                sx={{
                  mt: 1,
                  textTransform: "capitalize",
                  borderRadius: "8px",
                  fontWeight: "500",
                  fontSize: "13px",
                  padding: "12px 20px",
                  color: "#fff !important",
                }}
              >
                {loading ? (
                  "Adding..."
                ) : (
                  <>
                    <AddIcon
                      sx={{
                        position: "relative",
                        top: "-2px",
                      }}
                      className="mr-3px"
                    />{" "}
                    Add
                  </>
                )}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </form>
    </>
  );
};
export default AddForm;
