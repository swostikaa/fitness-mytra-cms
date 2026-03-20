import * as React from "react";
import { useContext } from "react";
import PropTypes from "prop-types";
import { Box, ListItem, Typography } from "@mui/material";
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
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { SellOutlined } from "@mui/icons-material";
import EditMeasurements from "@/components/Model/Measurements/editMeasurements";
import sugstnApi from "services/apis/suggesstions.api";
import AddSuggesstion from "@/components/Model/Suggesstions/addSuggesstion";
import DeleteSuggestion from "@/components/Model/Suggesstions/deleteSuggesstion";
import EditSuggesstion from "@/components/Model/Suggesstions/editSuggesstion";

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
    id: "id",
    numeric: false,
    disablePadding: true,
    label: "Id",
  },
  {
    id: "title",
    numeric: true,
    disablePadding: false,
    label: "Title",
  },
  {
    id: "description",
    numeric: true,
    disablePadding: false,
    label: "Description",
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

export default function Measurements() {
  const [order, setOrder] = React.useState("asc");
  const [orderBy, setOrderBy] = React.useState("");
  const [rows, setRows] = useState([]);
  const [dataCount, setDataCount] = useState(0);
  const [createModal, setCreateModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [sugnData, setSugnData] = useState({});
  const [filterData, setFilterData] = useState({ pageNo: 0, pageSize: 10 });
  const [searchKeyword, setSearchKeyword] = React.useState(null);
  const [loading, setLoading] = React.useState(true);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  React.useEffect(() => {
    getAllSuggesstions();
  }, []);

  const getAllSuggesstions = () => {
    setLoading(true);
    sugstnApi
      .getAllSuggestions()
      .then((res) => {
        setRows(res.data);
      })
      .catch((err) => {
        console.log("getting error");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleCreateChange = () => {
    getAllMeasurements();
  };
  const handleEditChange = () => {
    getAllMeasurements();
  };
  const handleDeleteChange = () => {
    getAllMeasurements();
  };

  const SuggnModalCallBuild = () => {
    return (
      <>
        {createModal && (
          <AddSuggesstion
            handleClose={(e) => setCreateModal(e)}
            handleChange={handleCreateChange}
          />
        )}
        {editModal && (
          <EditSuggesstion
            handleClose={(e) => setEditModal(e)}
            sugnData={sugnData}
            handleChange={handleEditChange}
          />
        )}

        {deleteModal && (
          <DeleteSuggestion
            handleClose={(e) => setDeleteModal(e)}
            sugnData={sugnData}
            handleChange={handleDeleteChange}
          />
        )}
      </>
    );
  };

  const handleEdit = (data) => {
    setSugnData(data);
    setEditModal(true);
  };

  const handleDelete = (data) => {
    setSugnData(data);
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
            <TextField
              size="small"
              sx={{ width: 220 }}
              placeholder="search measurements type"
              name="search"
              id="search"
              autoFocus
              value={searchKeyword}
              onChange={(e) => {
                setSearchKeyword(e.target.value);
              }}
              InputProps={{
                endAdornment: searchKeyword && (
                  <InputAdornment position="end">
                    <IconButton
                      edge="end"
                      sx={{ color: "#757FEF" }}
                      onClick={() => {
                        setSearchKeyword("");
                        filterData.keyword = "";
                      }}
                      onMouseDown={(e) => e.preventDefault()}
                    >
                      <ClearIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <IconButton
              sx={{ color: "#757FEF" }}
              className="ml-10px"
              onClick={{}}
            >
              <SearchIcon />
            </IconButton>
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
                        <TableCell>{row.id}</TableCell>
                        {/* <TableCell> <img
                        src={row.thumbnailUrl}
                        alt="Suggestion"
                        width={40}
                        height={40}
                        className="borRadius100"
                      /></TableCell> */}
                        <TableCell>{row.title}</TableCell>
                        <TableCell>{row.description}</TableCell>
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
                            {/* <Tooltip title="view" placement="top">
                              <IconButton
                                onClick={() => handleView(row)}
                                aria-label="view"
                                size="small"
                                color="primary"
                                className="primary"
                              >
                                <RemoveRedEyeIcon fontSize="small" />
                              </IconButton>
                            </Tooltip> */}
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
        <SuggnModalCallBuild></SuggnModalCallBuild>
      </Card>
    </>
  );
}
