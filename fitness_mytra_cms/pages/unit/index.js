import * as React from "react";
import PropTypes from "prop-types";
import { Box, FormControl } from "@mui/material";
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
import DeleteIcon from "@mui/icons-material/Delete";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";
import Autocomplete from "@mui/material/Autocomplete";
import TextField from "@mui/material/TextField";
import CircularProgress from "@mui/material/CircularProgress";
import EditMeasurements from "@/components/Model/Measurements/editMeasurements";
import DeleteMeasurements from "@/components/Model/Measurements/deleteMeasurement";
import { toast, ToastContainer } from "react-toastify";
import unitApis from "services/apis/unit.api";
import AddUnit from "@/components/Model/Unit/addUnit";
import DeleteUnit from "@/components/Model/Unit/deleteUnit";
import EditUnit from "@/components/Model/Unit/editUnit";

function descendingComparator(a, b, orderBy) {
  if (b[orderBy] < a[orderBy]) {
    return -1;
  }
  if (b[orderBy] > a[orderBy]) {
    return 1;
  }
  return 0;
}
const headCells = [
  {
    id: "calories",
    numeric: true,
    disablePadding: false,
    label: "Calories",
  },
  {
    id: "quantityGram",
    numeric: true,
    disablePadding: false,
    label: "QuantityGram",
  },
  {
    id: "measurement",
    numeric: true,
    disablePadding: false,
    label: "Measurements",
  },
  {
    id: "action",
    numeric: true,
    disablePadding: false,
    label: "Action",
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
  const [allDisease, setAllDisease] = useState([]);
  const [selectedDisease, setSelectedDisease] = useState(allDisease[0]);
  const [createModal, setCreateModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [unitsData, setUnitsData] = useState({});
  const [loading, setLoading] = React.useState(false);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  React.useEffect(() => {
    getAllUnitById(3);
  }, []);

  const getAllUnitById = (id) => {
    unitApis
      .getUnitById(id)
      .then((res) => {
        setRows(res.data);
      })
      .catch((err) => {
        toast.error("getting error while fetching data!", {
          position: toast.POSITION.BOTTOM_RIGHT,
        });
      });
  };

  const handleDiseaseSelect = (value) => {
    setSelectedDisease(value?.diseaseId);
    if (selectedDisease) {
      getAllUsers(selectedDisease);
    }
  };

  const handleCreateChange = () => {
    getAllUsers();
  };
  const handleEditChange = () => {
    getAllUsers();
  };
  const handleDeleteChange = () => {
    getAllUsers();
  };

  const UnitModalCallBuild = () => {
    return (
      <>
        {createModal && (
          <AddUnit
            handleClose={(e) => setCreateModal(e)}
            handleChange={handleCreateChange}
          />
        )}
        {editModal && (
          <EditUnit
            handleClose={(e) => setEditModal(e)}
            unitsData={unitsData}
            handleChange={handleEditChange}
          />
        )}

        {deleteModal && (
          <DeleteUnit
            handleClose={(e) => setDeleteModal(e)}
            unitsData={unitsData}
            handleChange={handleDeleteChange}
          />
        )}
      </>
    );
  };

  const handleEdit = (data) => {
    setUnitsData(data);  
    setEditModal(true);
  };

  const handleDelete = (data) => {
    setUnitsData(data);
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
                    {...params}
                    inputProps={{
                      ...params.inputProps,
                    }}
                    placeholder="select by Id"
                  />
                )}
                onChange={(event, value) => {
                  handleDiseaseSelect(value);
                }}
              />
            </FormControl>
          </Box>
          <Button
            onClick={() => setCreateModal(true)}
            variant="contained"
            sx={{
              textTransform: "capitalize",
              borderRadius: "8px",
              fontWeight: "500",
              fontSize: "13px",
              padding: "5px 10px",
              color: "#fff !important",
            }}
          >
            <AddIcon
              sx={{ position: "relative", top: "-1px" }}
              className="mr-1px"
            />{" "}
            Add
          </Button>
        </Box>

        <Paper sx={{ width: "100%", mb: 2 }}>
          <TableContainer>
            <Table
              sx={{ minWidth: 750 }}
              aria-labelledby="tableTitle"
              size={"medium"}
            >
              <EnhancedTableHead
                order={order}
                orderBy={orderBy}
                onRequestSort={handleRequestSort}
                rowCount={rows.length}
              />
              {loading ? (
                <div style={{ position: "absolute", top: "62%", left: "60%" }}>
                  <CircularProgress
                    variant="indeterminate"
                    disableShrink
                    sx={{
                      color: "inherit",
                      animationDuration: "1000ms",
                      position: "absolute",
                      left: 0,
                    }}
                    size={20}
                    thickness={4}
                  />
                </div>
              ) : (
                <TableBody>
                  {rows.map((row, index) => {
                    return (
                      <TableRow hover key={row.id} sx={{ cursor: "pointer" }}>
                        <TableCell>{row.calories}</TableCell>
                        <TableCell>{row.quantityGram}</TableCell>
                        <TableCell>
                          {row.measurement.type}
                        </TableCell>

                        <TableCell>
                          <Box
                            sx={{
                              display: "inline-block",
                            }}
                          >
                            <Tooltip title="Remove" placement="top">
                              <IconButton
                                aria-label="remove"
                                size="small"
                                color="danger"
                                className="danger"
                                onClick={() => handleDelete(row)}
                              >
                                <DeleteIcon fontSize="inherit" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="edit" placement="top">
                              <IconButton
                                aria-label="edit"
                                size="small"
                                color="primary"
                                className="primary"
                                onClick={() => handleEdit(row)}
                              >
                                <DriveFileRenameOutlineIcon fontSize="inherit" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              )}
            </Table>
          </TableContainer>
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
        <UnitModalCallBuild></UnitModalCallBuild>
      </Card>
    </>
  );
}
