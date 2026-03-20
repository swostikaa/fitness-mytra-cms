import { useRouter } from "next/router";
import { Card, Typography, Button, Box, Grid } from "@mui/material";
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper";
import moment from "moment/moment";

const UserDetails = () => {
    const router = useRouter();
    const { id } = router.query;
    const [isLoading, setIsLoading] = useState(true);
    const [usersData, setUsersData] = useState({});

    // useEffect(() => {
    //     loadTemplateDetails();
    // }, [])

    // const loadTemplateDetails = () => {
    //     setIsLoading(true);
    //     templateApi
    //         .getTemplateById(id)
    //         .then((res) => {
    //             setUsersData(res.data);
    //         })
    //         .catch((err) => {
    //             console.log("error occured");
    //         }).finally(() => {
    //             setIsLoading(false);
    //         })
    // }

    return (
        <Box>
            <Card
                sx={{
                    boxShadow: "none",
                    borderRadius: "10px",
                    p: "25px",
                    mb: "15px",
                    textAlign: "left",
                }}
            >
                {isLoading ? (
                    <Typography>Loading Details.....</Typography>

                ) :
                    (
                        <Grid
                            container
                            rowSpacing={2}
                            alignItems="center"
                            columnSpacing={{ xs: 1, sm: 1, md: 1, lg: 3, xl: 4 }}
                        >
                            <Grid item xs={12} md={12} lg={4} xl={5}>
                                <Swiper
                                    navigation={true}
                                    modules={[Navigation]}
                                    className="product-img-slider"
                                >
                                    <SwiperSlide>
                                        <div align="center">
                                            <img src={"/images/member3.png"} />
                                            <Typography as="h5" fontWeight="500" fontSize="18px" mb="10px"> Template Name : {templateData.name}</Typography>
                                        </div>
                                    </SwiperSlide>
                                </Swiper>
                            </Grid>

                            <Grid item xs={12} md={12} lg={4} xl={7}>
                                <Box>
                                    <Typography>Diesease Data</Typography>
                                    <ul>
                                        <li>
                                            <span>Uploaded Date :</span>
                                            {moment(templateData?.createdDate).format(
                                                datetimeconst.FORMAT1
                                            )}
                                        </li>
                                        <li><span>Description: </span> {templateData.description}</li>
                                        <li><span>FirmName: </span> {templateData.firmName}</li>
                                        <li><span>Service Name: </span> {templateData.serviceName}</li>
                                    </ul>
                                </Box>
                            </Grid>
                            <Grid item xs={12} md={12} lg={4} xl={7}>
                                <Box>
                                    <Typography>User Activity</Typography>
                                    <ul>
                                        <li>
                                            <span>Uploaded Date :</span>
                                            {moment(templateData?.createdDate).format(
                                                datetimeconst.FORMAT1
                                            )}
                                        </li>
                                        <li><span>Description: </span> {templateData.description}</li>
                                        <li><span>FirmName: </span> {templateData.firmName}</li>
                                        <li><span>Service Name: </span> {templateData.serviceName}</li>
                                    </ul>
                                </Box>
                            </Grid>
                        </Grid>
                    )}

            </Card>
        </Box>
    );
}

// export async function getStaticProps({ params, query }) {
//     const { templateData } = query;
//     const parsedTemplateData = JSON.parse(templateData);

//     return {
//         props: {
//             templateData: parsedTemplateData,
//         },
//     };
// }

export default UserDetails;



