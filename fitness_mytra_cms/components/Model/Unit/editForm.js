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
import Autocomplete from "@mui/material/Autocomplete";
import measurementsApis from "services/apis/measurements.api";
import EditNoteRoundedIcon from "@mui/icons-material/EditNoteRounded";
import foodApis from "services/apis/foods.api";
import { CloseFullscreen } from "@mui/icons-material";
import unitApis from "services/apis/unit.api";


const EditForm = ({ handleClose, unitsData, handleChange }) => {
    const {
        register,
        handleSubmit,
        clearErrors,
        formState: { errors },
    } = useForm();
    const [unitData, setUnitData] = useState(unitsData);
    const [allMeasurements, setAllMeasurements] = useState([]);
    const [selectedMeasurements, setSelectedMeasurements] = useState(
        allMeasurements[0]
    );
    const [allFoods, setAllFoods] = useState({});
    const [selectedFood, setSelectedFood] = useState(allFoods[0]);
    const [loading, setLoading] = useState(false);


    useEffect(() => {
        foodApis
            .getAllFoods()
            .then((res) => {
                setAllFoods(res.data);
            })
            .catch((err) => { });
        getAllMeasurements();
    }, []);

    const handleInputChange = (e) => {
        setUnitData({ ...unitData, [e.target.name]: e.target.value });
    };

    const getAllMeasurements = () => {
        measurementsApis
            .getAllMeasurements()
            .then((res) => {
                setAllMeasurements(res.data);
            })
            .catch((err) => { });
    };

    const handleMeasurementSelect = (value) => {
        setSelectedMeasurements(value?.id);
    };
    const handleFoodSelect = (value) => {
        setSelectedFood(value?.id);
    };

    const onSubmit = (data) => {
        unitData.calories = data.calories;
        unitData.quantityGram = data.quantityGram;
        unitData.measurement = selectedMeasurements;
        console.log("data", unitData);
        unitApis.editUnit(unitData.id, data)
            .then((res) => {
                handleChange();
            })
            .catch((err) => {
                console.log("getting update error");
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
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                Calories
                            </Typography>

                            <TextField
                                placeholder="add calorie"
                                autoComplete="name"
                                name="calories"
                                required
                                fullWidth
                                defaultValue={unitData.calories}
                                onChange={(e) => {
                                    handleInputChange(e);
                                }}
                                {...register("calories", { required: "This field is required" })}
                                error={!!errors.calorie}
                                helperText={errors.calorie?.message}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                Quantity-Gram
                            </Typography>

                            <TextField
                                placeholder="add quantity"
                                name="quantityGram"
                                required
                                fullWidth
                                defaultValue={unitData.quantityGram}
                                onChange={(e) => {
                                    handleInputChange(e);
                                }}
                                {...register("quantityGram", {
                                    required: "This field is required",
                                })}
                                error={!!errors.quantityGram}
                                helperText={errors.quantityGram?.message}
                            />
                        </Grid>

                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                Select Foods
                            </Typography>
                            <Autocomplete
                                value={selectedFood}
                                fullWidth
                                options={allFoods}
                                getOptionLabel={(option) => option.foodName}
                                renderOption={(props, option) => (
                                    <Box component="li" {...props}>
                                        {option.foodName}
                                    </Box>
                                )}
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        inputProps={{
                                            ...params.inputProps,
                                        }}
                                        placeholder="select foods"
                                    />
                                )}
                                onChange={(event, value) => {
                                    handleFoodSelect(value);
                                }}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                Select Measurements
                            </Typography>
                            <Autocomplete
                                value={selectedMeasurements}
                                fullWidth
                                options={allMeasurements}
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
                                        placeholder="select measurements"
                                    />
                                )}
                                onChange={(event, value) => {
                                    handleMeasurementSelect(value);
                                }}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                carbs
                            </Typography>
                            <TextField
                                placeholder="add carbs"
                                name="carbs"
                                type="number"
                                required
                                defaultValue={unitData.macroNutrient.carbs}
                                fullWidth
                                onChange={(e) => {
                                    unitsData.macroNutrient.carbs = e.target.value;
                                }}
                            // {...register("carbs", {
                            //     required: "carbs is required",
                            // })}
                            // error={!!errors.carbs}
                            // helperText={errors.carbs?.message}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                fiber
                            </Typography>

                            <TextField
                                placeholder="add fiber"
                                name="fiber"
                                type="number"
                                required
                                fullWidth
                                defaultValue={unitData.macroNutrient.fiber}
                                onChange={(e) => {
                                    unitsData.macroNutrient.fiber = e.target.value;
                                }}
                            // {...register("fiber", {
                            //     required: "fiber is required",
                            // })}
                            // error={!!errors.fiber}
                            // helperText={errors.fiber?.message}
                            />
                        </Grid>

                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                zinc
                            </Typography>

                            <TextField
                                placeholder="add zinc"
                                name="zinc"
                                required
                                fullWidth
                                type="number"
                                defaultValue={unitData.microNutrient.zinc}
                                onChange={(e) => {
                                    unitsData.macroNutrient.zinc = e.target.value;
                                }}
                            // {...register("zinc", {
                            //     required: "zinc is required",
                            // })}
                            // error={!!errors.zinc}
                            // helperText={errors.zinc?.message}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                manganese
                            </Typography>

                            <TextField
                                placeholder="add manganese"
                                name="manganese"
                                required
                                fullWidth
                                type="number"
                                defaultValue={unitData.microNutrient.manganese}
                                onChange={(e) => {
                                    unitsData.microNutrient.manganese = e.target.value;
                                }}
                            // {...register("manganese", {
                            //     required: "manganese is required",
                            // })}
                            // error={!!errors.manganese}
                            // helperText={errors.manganese?.message}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                magnesium
                            </Typography>

                            <TextField
                                placeholder="add magnesium"
                                name="magnesium"
                                required
                                fullWidth
                                type="number"
                                defaultValue={unitData.microNutrient.magnesium}
                                onChange={(e) => {
                                    unitsData.microNutrient.magnesium = e.target.value;
                                }}
                            // {...register("magnesium", {
                            //     required: "magnesium is required",
                            // })}
                            // error={!!errors.magnesium}
                            // helperText={errors.magnesium?.message}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                potassium
                            </Typography>

                            <TextField
                                placeholder="add potassium"
                                name="potassium"
                                required
                                fullWidth
                                type="number"
                                defaultValue={unitData.microNutrient.potassium}
                                onChange={(e) => {
                                    unitsData.microNutrient.potassium = e.target.value;
                                }}
                            // {...register("potassium", {
                            //     required: "potassium is required",
                            // })}
                            // error={!!errors.potassium}
                            // helperText={errors.potassium?.message}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                calcium
                            </Typography>

                            <TextField
                                placeholder="add calcium"
                                name="calcium"
                                required
                                fullWidth
                                defaultValue={unitData.microNutrient.calcium}
                                type="number"

                            // {...register("calcium", {
                            //     required: "calcium is required",
                            // })}
                            // error={!!errors.calcium}
                            // helperText={errors.calcium?.message}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                protein
                            </Typography>

                            <TextField
                                placeholder="add protein"
                                name="protein"
                                required
                                fullWidth
                                type="number"
                                defaultValue={unitData.macroNutrient.protein}
                                onChange={(e) => {
                                    unitsData.macroNutrient.protein = e.target.value;
                                }}
                            // {...register("protein", {
                            //     required: "protein is required",
                            // })}
                            // error={!!errors.protein}
                            // helperText={errors.protein?.message}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                fats
                            </Typography>

                            <TextField
                                placeholder="add fats"
                                name="fats"
                                required
                                fullWidth
                                type="number"
                                defaultValue={unitData.macroNutrient.fats}
                                onChange={(e) => {
                                    unitsData.macroNutrient.fats = e.target.value;
                                }}
                            // {...register("fats", {
                            //     required: "fats is required",
                            // })}
                            // error={!!errors.fats}
                            // helperText={errors.fats?.message}
                            />
                        </Grid>


                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                vitaminA
                            </Typography>

                            <TextField
                                placeholder="add vitaminA"
                                name="vitaminA"
                                required
                                fullWidth
                                type="number"
                                defaultValue={unitData.microNutrient.vitaminA}
                                onChange={(e) => {
                                    unitsData.microNutrient.vitaminA = e.target.value;
                                }}
                            // {...register("vitaminA", {
                            //     required: "vitaminA is required",
                            // })}
                            // error={!!errors.vitaminA}
                            // helperText={errors.vitaminA?.message}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                vitaminB
                            </Typography>

                            <TextField
                                placeholder="add vitaminB"
                                name="vitaminB"
                                required
                                fullWidth
                                type="number"
                                defaultValue={unitData.microNutrient.vitaminB}

                                onChange={(e) => {
                                    unitsData.microNutrient.vitaminB = e.target.value;
                                }}
                            // {...register("vitaminB", {
                            //     required: "vitaminB is required",
                            // })}
                            // error={!!errors.vitaminB}
                            // helperText={errors.vitaminB?.message}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                vitaminC
                            </Typography>

                            <TextField
                                placeholder="add vitaminC"
                                name="vitaminC"
                                required
                                fullWidth
                                type="number"
                                defaultValue={unitData.microNutrient.vitaminC}

                                onChange={(e) => {
                                    unitsData.microNutrient.vitaminC = e.target.value;
                                }}
                            // {...register("vitaminC", {
                            //     required: "vitaminC is required",
                            // })}
                            // error={!!errors.vitaminC}
                            // helperText={errors.vitaminC?.message}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                vitaminD
                            </Typography>

                            <TextField
                                placeholder="add vitaminD"
                                name="vitaminD"
                                required
                                fullWidth
                                type="number"
                                defaultValue={unitData.microNutrient.vitaminD}

                                onChange={(e) => {
                                    unitsData.microNutrient.vitaminD = e.target.value;
                                }}
                            // {...register("vitaminD", {
                            //     required: "vitaminD is required",
                            // })}
                            // error={!!errors.vitaminD}
                            // helperText={errors.vitaminD?.message}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                vitaminE
                            </Typography>

                            <TextField
                                placeholder="add vitaminE"
                                name="vitaminE"
                                required
                                fullWidth
                                type="number"
                                defaultValue={unitData.microNutrient.vitaminE}
                                onChange={(e) => {
                                    unitsData.microNutrient.vitaminE = e.target.value;
                                }}
                            // {...register("vitaminE", {
                            //     required: "vitaminE is required",
                            // })}
                            // error={!!errors.vitaminE}
                            // helperText={errors.vitaminE?.message}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                vitaminK
                            </Typography>

                            <TextField
                                placeholder="add vitaminK"
                                name="vitaminK"
                                required
                                fullWidth
                                type="number"
                                defaultValue={unitData.microNutrient.vitaminK}

                                onChange={(e) => {
                                    unitsData.microNutrient.vitaminK = e.target.value;
                                }}
                            // {...register("vitaminK", {
                            //     required: "vitaminK is required",
                            // })}
                            // error={!!errors.vitaminK}
                            // helperText={errors.vitaminK?.message}
                            />
                        </Grid>
                        <Grid item xs={12} md={12} lg={4}>
                            <Typography
                                as="h5"
                                sx={{
                                    fontWeight: "500",
                                    fontSize: "14px",
                                    mb: "12px",
                                }}
                            >
                                iron
                            </Typography>

                            <TextField
                                placeholder="add iron"
                                name="iron"
                                required
                                fullWidth
                                type="number"
                                defaultValue={unitData.microNutrient.iron}
                                onChange={(e) => {
                                    handleInputChange(e);
                                }}
                            // {...register("iron", {
                            //     required: "iron is required",
                            // })}
                            // error={!!errors.iron}
                            // helperText={errors.iron?.message}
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
                                    "Editing..."
                                ) : (
                                    <>
                                        <EditNoteRoundedIcon
                                            sx={{
                                                position: "relative",
                                                top: "-2px",
                                            }}
                                            className="mr-3px"
                                        />{" "}
                                        Edit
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
export default EditForm;
