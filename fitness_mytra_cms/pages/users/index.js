import * as React from "react";
import { useContext } from "react";
import PropTypes from "prop-types";
import { Box, FormControl, InputLabel, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import TableSortLabel from "@mui/material/TableSortLabel";
import Paper from "@mui/material/Paper";
import { visuallyHidden } from "@mui/utils";
import { useState } from "react";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import Tooltip from "@mui/material/Tooltip";
import EditIcon from '@mui/icons-material/Edit';
import Link from "next/link";
import DeleteIcon from "@mui/icons-material/Delete";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import Grid from "@mui/material/Grid";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import SearchIcon from "@mui/icons-material/Search";
import CircularProgress from "@mui/material/CircularProgress";
import ClearIcon from "@mui/icons-material/Clear";
import InputAdornment from "@mui/material/InputAdornment";
import AddMeasurements from "@/components/Model/Measurements/addMeasurement";
import EditMeasurements from "@/components/Model/Measurements/editMeasurements";
import DeleteMeasurements from "@/components/Model/Measurements/deleteMeasurement";
import userApis from "services/apis/users.api";
import { toast, ToastContainer } from "react-toastify";
import diseaseApis from "services/apis/disease.api";
import axios from "axios";
import CallIcon from '@mui/icons-material/Call';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import Stack from '@mui/material/Stack';
import UpdateUserGoals from "@/components/Model/Users/updateUserGoals";

function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}
const contactLists = [
  {
    image: '/images/member2.png',
    name: 'Evangelina Mcclain',
    userName: '@evangelinaMcclain',
    email: 'evangelinaMcclain@gmail.com',
    projectUrl: '#',
    post: '10k',
    followers: '4.20k',
    followings: '15k',
  },
  {
    image: '/images/member3.png',
    name: 'Candice Munoz',
    userName: '@candiceMunoz',
    email: 'candiceMunoz@gmail.com',
    projectUrl: '#',
    post: '5k',
    followers: '2.20k',
    followings: '12k',
  },
  {
    image: '/images/member4.png',
    name: 'Bernard Langley',
    userName: '@bernardLangley',
    email: 'bernardLangley@gmail.com',
    projectUrl: '#',
    post: '19k',
    followers: '10.20k',
    followings: '30k',
  },
  {
    image: '/images/member5.png',
    name: 'Kristie Hall',
    userName: '@kristieHall',
    email: 'kristieHall@gmail.com',
    projectUrl: '#',
    post: '14k',
    followers: '9.20k',
    followings: '40k',
  },
  {
    image: '/images/member8.png',
    name: 'Cervantes Kramer',
    userName: '@cervantesKramer',
    email: 'cervantesKramer@gmail.com',
    projectUrl: '#',
    post: '25k',
    followers: '35.20k',
    followings: '10k',
  },
  {
    image: '/images/member11.png',
    name: 'English Haney',
    userName: '@englishHaney',
    email: 'englishHaney@gmail.com',
    projectUrl: '#',
    post: '12k',
    followers: '12.20k',
    followings: '1205',
  },
];

function getComparator(order, orderBy) {
  return order === "desc"
    ? (a, b) => descendingComparator(a, b, orderBy)
    : (a, b) => -descendingComparator(a, b, orderBy);
}

function stableSort(array, comparator) {
  const stabilizedThis = array.map((el, index) => [el, index]);
  stabilizedThis.sort((a, b) => {
    const order = comparator(a[0], b[0]);
    if (order !== 0) {
      return order;
    }
    return a[1] - b[1];
  });
  return stabilizedThis.map((el) => el[0]);
}

function EnhancedTableHead(props) {
  const { order, orderBy, onRequestSort } = props;
  const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };

  return (
    <TableHead sx={{ background: "#F7FAFF" }}>
      <TableRow>
        {headCells.map((headCell) => (
          <TableCell
            key={headCell.id}
            sortDirection={orderBy === headCell.id ? order : false}
          >
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={orderBy === headCell.id ? order : "asc"}
              onClick={createSortHandler(headCell.id)}
            >
              {headCell.label}
              {orderBy === headCell.id ? (
                <Box component="span" sx={visuallyHidden}>
                  {order === "desc" ? "sorted descending" : "sorted ascending"}
                </Box>
              ) : null}
            </TableSortLabel>
          </TableCell>
        ))}
      </TableRow>
    </TableHead>
  );
}

EnhancedTableHead.propTypes = {
  onRequestSort: PropTypes.func.isRequired,
  order: PropTypes.oneOf(["asc", "desc"]).isRequired,
  orderBy: PropTypes.string.isRequired,
  rowCount: PropTypes.number.isRequired,
};

export default function Users() {
  const [order, setOrder] = React.useState("asc");
  const [orderBy, setOrderBy] = React.useState("");
  const [rows, setRows] = useState([]);
  const [userData, setUserData] = useState({});
  const [allDisease, setAllDisease] = useState([]);
  const [selectedDisease, setSelectedDisease] = useState(allDisease[0]);
  const [editModal, setEditModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [measurementsData, setMeasurementsData] = useState({});
  const [loading, setLoading] = React.useState(false);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  React.useEffect(() => {
    getAllDisase();
    // getAllUsers(selectedDisease);
  }, []);

  const getAllDisase = () => {
    diseaseApis
      .getAllDisease()
      .then((res) => {
        setAllDisease(res.data);
      })
      .catch((err) => {
        console.log("getting error");
      });
  };

  const getAllUsers = (diseaseId) => {
    setLoading(true);
    userApis
      .getAllUsersByDisease(diseaseId)
      .then((res) => {
        setRows(res.data);
      })
      .catch((err) => {
        console.log("getting user fetch error");
        toast.error("getting error while fetching user data!", {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleDiseaseSelect = (value) => {
    console.log("this is disease value", value);
    setSelectedDisease(value?.diseaseId);
    if (selectedDisease) {
      getAllUsers(selectedDisease);
    }
  };


  const handleEditChange = () => {
    getAllUsers();
  };
  const handleDeleteChange = () => {
    getAllUsers();
  };

  const UserModalCallBuild = () => {
    return (
      <>
        {editModal && (
          <UpdateUserGoals
            handleClose={(e) => setEditModal(e)}
            userData={userData}
            handleChange={handleEditChange}
          />
        )}

        {deleteModal && (
          <DeleteMeasurements
            handleClose={(e) => setDeleteModal(e)}
            measurementsData={measurementsData}
            handleChange={handleDeleteChange}
          />
        )}
      </>
    );
  };

  const handleEdit = (data) => {
    setUserData(data);
    setEditModal(true);
  };

  const handleDelete = (data) => {
    setMeasurementsData(data);
    setDeleteModal(true);
  };

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <>
      <Card
        sx={{
          boxShadow: "none",
          borderRadius: "10px",
          p: "10px 10px 5px",
          mb: "5px",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBottom: "10px",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <FormControl sx={{ minWidth: 120 }} size="small">
              <Autocomplete
                value={selectedDisease}
                size="small"
                sx={{ width: 200 }}
                options={allDisease}
                getOptionLabel={(option) => option.name}
                renderOption={(props, option) => (
                  <Box component="li" {...props}>
                    {option.name}
                  </Box>
                )}
                renderInput={(params) => (
                  <TextField
                    sx={{ mb: 1 }}
                    {...params}
                    inputProps={{
                      ...params.inputProps,
                    }}
                    placeholder="select diesase wise User"
                  />
                )}
                onChange={(event, value) => {
                  handleDiseaseSelect(value);
                }}
              />
            </FormControl>
          </Box>
        </Box>

        <Paper sx={{ width: "100%", mb: 2 }}>
          <Grid
            container
            rowSpacing={1}
            columnSpacing={{ xs: 1, sm: 1, md: 1, lg: 1, xl: 2 }}
          >
            {contactLists.map((contactList) => (
              <Grid item xs={12} sm={6} md={6} lg={4} xl={3} key={contactList.name}>
                <Card
                  sx={{
                    textAlign: "center",
                    boxShadow: "none",
                    borderRadius: "10px",
                    p: "20px 15px",
                    mb: "15px",
                  }}
                >
                  <Box>
                    <Stack direction="row" alignItems="center" justifyContent="flex-end" spacing={1}>
                      <Tooltip title="Delete" arrow placement="top">
                        <IconButton aria-label="delete" size="small">
                          <DeleteIcon
                            fontSize="inherit"
                            sx={{
                              color: '#A9A9C8',
                            }}
                          />
                        </IconButton>
                      </Tooltip>

                      <Tooltip title="Edit" arrow placement="top">
                        <IconButton aria-label="edit" size="small">
                          <EditIcon
                            fontSize="inherit"
                            sx={{
                              color: '#A9A9C8',
                            }}
                          />
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </Box>
                  <img
                    src={contactList.image}
                    alt="Member"
                    width="148px"
                    height="148px"
                    className="borRadius100"
                  />
                  <Typography
                    as="h4"
                    sx={{
                      fontSize: 16,
                      fontWeight: 500,
                      mt: '10px',
                    }}
                  >
                    {contactList.name}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: 13,
                      color: '#A9A9C8',
                      mb: 2,
                    }}
                  >
                    {contactList.userName}
                  </Typography>

                  <Box>
                    <Link href={`mailto:${contactList.email}`} className="text-decoration-none">
                      <Button
                        variant="contained"
                        color="primary"
                        sx={{
                          textTransform: 'capitalize',
                          borderRadius: '8px',
                          m: '0 5px',
                          color: "#fff !important"
                        }}
                      >
                        Message
                      </Button>
                    </Link>

                    <Link href={contactList.projectUrl} className="text-decoration-none">
                      <Button
                        variant="contained"
                        color="secondary"
                        sx={{
                          textTransform: 'capitalize',
                          borderRadius: '8px',
                          m: '0 5px',
                          color: "#fff !important"
                        }}
                      >
                        Projects
                      </Button>
                    </Link>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={rows.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
            className="ss-table-table-pagination"
          />
        </Paper>
        <ToastContainer />
        <UserModalCallBuild></UserModalCallBuild>
      </Card>
    </>
  );
}
