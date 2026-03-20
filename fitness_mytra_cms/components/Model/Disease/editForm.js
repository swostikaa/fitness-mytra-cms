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
import EditNoteRoundedIcon from "@mui/icons-material/EditNoteRounded";
import { FastForward } from "@mui/icons-material";


const EditForm = ({ handleClose, handleChange, diseaseData }) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();
    const [disease, setDisease] = useState(diseaseData);

    const handleInputChange = (e) => {
        setDisease({ ...disease, [e.target.name]: e.target.value });
    };
    // const convertToNepali = async (englishText) => {
    //   try {
    //     const [translation] = await translateClient.translate(englishText, "ne");
    //     return translation;
    //   } catch (error) {
    //     console.error("Translation error:", error);
    //     return ""; // Return an empty string in case of an error
    //   }
    // };

    const onSubmit = (data) => {
        diseaseApis
            .EditDisease(diseaseData.diseaseId, data)
            .then((res) => {
                handleChange();
            })
            .catch((err) => {

            })
            .finally(() => {
                handleClose(false);
            })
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
                                Disease Name
                            </Typography>

                            <TextField
                                placeholder="disease name"
                                autoComplete="name"
                                name="type"
                                required
                                fullWidth
                                defaultValue={disease.name}
                                id="name"
                                autoFocus
                                {...register("name", {
                                    required: "disease name is required",
                                })}
                                error={!!errors.name}
                                helperText={errors.name?.message}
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
                                Disease Nepali Name
                            </Typography>

                            <TextField
                                placeholder="disease nepali name"
                                autoComplete="nepali name"
                                name="type"
                                required
                                fullWidth
                                autoFocus
                                defaultValue={disease.nepaliName}
                                {...register("nepaliName", {
                                    required: "nepali name is required",
                                })}
                                error={!!errors.nepaliName}
                                helperText={errors.nepaliName?.message}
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
