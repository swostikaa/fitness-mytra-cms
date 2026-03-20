import * as React from "react";
import { Box, MenuItem, Select, Typography } from "@mui/material";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import AddIcon from "@mui/icons-material/Add";
import ClearIcon from "@mui/icons-material/Clear";
import { useState } from "react";
import { useForm } from "react-hook-form";
import diseaseApis from "services/apis/disease.api";
import Autocomplete from "@mui/material/Autocomplete";
import categoryApis from "services/apis/category.api";
import measurementsApis from "services/apis/measurements.api";
import foodApis from "services/apis/foods.api";

const AddForm = ({ handleClose, handleChange }) => {
  const {
    register,
    handleSubmit,
    clearErrors,
    setValue,
    formState: { errors },
  } = useForm();
  const [foods, setFoods] = useState({});
  const [category, setCategory] = useState({});
  const [measurements, setMeasurements] = useState({});
  const [selectedMeasurements, setSelectedMeasurements] = useState([]);

  React.useEffect(() => {
    getAllCategory();
    getAllMeasurements();
  }, []);

  const getAllMeasurements = () => {
    measurementsApis
      .getAllMeasurements()
      .then((res) => {
        setMeasurements(res.data);
      })
      .catch((err) => {});
  };
  const getAllCategory = () => {
    categoryApis
      .getAllCategory()
      .then((res) => {
        setCategory(res.data);
      })
      .catch((err) => {});
  };

  const handleInputChange = (e) => {
    setFoods({ ...foods, [e.target.name]: e.target.value });
  };
  const handleMeasurementChange = (event, value) => {
    const selectedMeasurements = value.map((measurements) => measurements.id);
    setSelectedMeasurements(selectedMeasurements);
  };

  const onSubmit = (data) => {
    data = {
      ...data,
      categoryId: foods.categoryId,
      measurementIds: selectedMeasurements,
      alternativeName: foods.alternativeName,
    };
    foodApis
    .addFoods(data)
    .then((res) =>{
      handleChange();
    })
    .catch((err) =>{
      console.log("error while adding new food", err);

    })
    .finally(()=>{
      handleClose();
    })
    console.log("add foods data", data);
    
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
                Food Name
              </Typography>

              <TextField
                placeholder="food name"
                autoComplete="name"
                name="foodName"
                required
                fullWidth
                id="name"
                autoFocus
                {...register("foodName", {
                  required: "food name is required",
                })}
                error={!!errors.foodName}
                helperText={errors.foodName?.message}
                onChange={(e) => {
                  handleInputChange(e);
                }}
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
                Alternative Name
              </Typography>

              <TextField
                placeholder="alternative food name"
                autoComplete="name"
                name="alternativeName"
                required
                fullWidth
                id="name"
                autoFocus
                onChange={(e) => {
                  handleInputChange(e);
                }}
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
                Category Name
              </Typography>
              <Autocomplete
                id="select-category"
                name="category"
                options={category}
                getOptionLabel={(option) => option.categoryName}
                renderOption={(props, option) => (
                  <Box component="li" {...props}>
                    {option.categoryName}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    inputProps={{
                      ...params.inputProps,
                    }}
                    placeholder="select food category"
                    {...register("category", {
                      required: "Please select food category",
                    })}
                    error={!!errors.category}
                    helperText={errors.category?.message}
                  />
                )}
                onChange={(event, value) => {
                  foods.categoryId = value?.id;
                  handleInputChange(event);
                  clearErrors("category");
                }}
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
                Measurements
              </Typography>
              <Autocomplete
                id="select-measurements"
                multiple
                limitMeasurements={2}
                name="measurementIds"
                options={measurements}
                getOptionLabel={(option) => option.type}
                renderOption={(props, option) => (
                  <Box component="li" {...props}>
                    {option.type}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    inputProps={{
                      ...params.inputProps,
                    }}
                    placeholder="select measuremets type"
                    // {...register("measurements", {
                    //   required,
                    // })}
                    // error={!!errors.measurements}
                    // helperText={errors.measurements?.message}
                  />
                )}
                onChange={(event, value) => {
                  handleMeasurementChange(event, value);
                }}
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
                Nepali Name
              </Typography>

              <TextField
                placeholder="food nepali name"
                autoComplete="nepali name"
                name="type"
                required
                fullWidth
                autoFocus
                {...register("foodNameNepali", {
                  required: "nepali name is required",
                })}
                error={!!errors.foodNameNepali}
                helperText={errors.foodNameNepali?.message}
                onChange={(e) => {
                  handleInputChange(e);
                  // const { value } = e.target;
                  // convertToNepali(value).then((translated) => {
                  //   setDisease({ ...disease, [e.target.name]: value });
                  //   setValue("nepaliName", translated); // Set the translated value using react-hook-form's setValue
                  // });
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
