import React from "react";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import GridViewIcon from "@mui/icons-material/GridView";
import PostAddIcon from "@mui/icons-material/PostAdd";
import DirectionsRunIcon from "@mui/icons-material/DirectionsRun";
import PeopleIcon from "@mui/icons-material/People";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import CategoryRoundedIcon from "@mui/icons-material/CategoryRounded";
import AnalyticsRoundedIcon from "@mui/icons-material/AnalyticsRounded";
import CoronavirusRoundedIcon from "@mui/icons-material/CoronavirusRounded";
import AdUnitsRoundedIcon from "@mui/icons-material/AdUnitsRounded";

export const SidebarData = [
  {
    title: "Dashboard",
    path: "/",
    icon: <GridViewIcon />,
    iconClosed: <KeyboardArrowRightIcon />,
    iconOpened: <KeyboardArrowDownIcon />,
  },
  {
    title: "Category",
    path: "/category/",
    icon: <CategoryRoundedIcon />,
  },
  {
    title: "Measurements",
    path: "/measurements/",
    icon: <AnalyticsRoundedIcon />,
  },
  {
    title: "Disease",
    path: "/disease/",
    icon: <CoronavirusRoundedIcon />,
  },
  {
    title: "Users",
    path: "/users/",
    icon: <PeopleIcon />,
    iconClosed: <KeyboardArrowRightIcon />,
    iconOpened: <KeyboardArrowDownIcon />,

    // subNav: [
    //   {
    //     title: "Users Status",
    //     path: "/user status",
    //   },
    //   {
    //     title: "Calorie",
    //     path: "/calorie",
    //   },
    // ],
  },
  {
    title: "Excercise",
    path: "/",
    icon: <DirectionsRunIcon />,
    iconClosed: <KeyboardArrowRightIcon />,
    iconOpened: <KeyboardArrowDownIcon />,

    subNav: [
      {
        title: "Diease Track",
        path: "/",
      },
      {
        title: "Profile",
        path: "/contact-list/profile/",
      },
    ],
  },
  {
    title: "Foods",
    path: "",
    icon: <RestaurantMenuIcon />,
    iconClosed: <KeyboardArrowRightIcon />,
    iconOpened: <KeyboardArrowDownIcon />,

    subNav: [
      {
        title: "General",
        path: "/foods",
      },
    ],
  },
  {
    title: "Unit",
    path: "/unit/",
    icon: <AdUnitsRoundedIcon />,
  },
  {
    title: "Suggesstions",
    path: "/suggesstions",
    icon: <PostAddIcon />,
    iconClosed: <KeyboardArrowRightIcon />,
    iconOpened: <KeyboardArrowDownIcon />,
  },
];
