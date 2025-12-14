
// import React, { useEffect, useMemo, useState } from "react";
// import PropTypes from "prop-types";
// import { Link } from "react-router-dom";
// import { isEmpty } from "lodash";
// import "bootstrap/dist/css/bootstrap.min.css";
// import TableContainer from "/src/components/Common/TableContainer";
// import * as Yup from "yup";
// import { useFormik } from "formik";
// import Spinners from "/src/components/Common/Spinner";

// // import components
// import Breadcrumbs from "/src/components/Common/Breadcrumb";
// import DeleteModal from "/src/components/Common/DeleteModal";

// import { 
//   Button, Col, Row, UncontrolledTooltip, 
//   Modal, ModalHeader, ModalBody, Form, Input, 
//   FormFeedback, Label, Card, CardBody 
// } from "reactstrap";
// import { ToastContainer } from "react-toastify";
// import moment from "moment";

// // Import Flatpickr
// import "flatpickr/dist/themes/material_blue.css";
// import Flatpickr from "react-flatpickr";
// import { del, get, put,post } from "../../helpers/api_helper";

// const Reservations = () => {
//   document.title = "Reservations | Solara Admin";

//   const [modal, setModal] = useState(false);
//   const [isEdit, setIsEdit] = useState(false);
//   const [reservation, setReservation] = useState(null);
//   const [reservations, setReservations] = useState([]);
//   const [isLoading, setLoading] = useState(false);
//   const [deleteModal, setDeleteModal] = useState(false);

//   // Fetch reservations
//   const fetchReservations = async () => {
//     try {
//       setLoading(true);
//       const data = await get("/api/reservations");
//       setReservations(data);
//     } catch (err) {
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchReservations();
//   }, []);

//   // validation
//   const validation = useFormik({
//     enableReinitialize: true,
//     initialValues: {
//       fullName: (reservation && reservation.fullName) || "",
//       phoneNumber: (reservation && reservation.phoneNumber) || "",
//       email: (reservation && reservation.email) || "",
//       guests: (reservation && reservation.guests) || "",
//       date: (reservation && reservation.date) || "",
//       time: (reservation && reservation.time) || "",
//       specialRequest: (reservation && reservation.specialRequest) || "",
//     },
//     validationSchema: Yup.object({
//       fullName: Yup.string().required("Please enter name"),
//       phoneNumber: Yup.string().required("Please enter phone number"),
//       email: Yup.string().email("Invalid email").required("Please enter email"),
//       guests: Yup.number().required("Please enter number of guests"),
//       date: Yup.string().required("Please select a date"),
//       time: Yup.string().required("Please enter time"),
//     }),
//     onSubmit: async (values) => {
//       try {
//         if (isEdit && reservation) {
//           // Update
//           await put(`/api/reservations/${reservation.id}`, values);
//         } else {
//           // Create
//           await post("/api/reservations", values);
//         }
//         validation.resetForm();
//         toggle();
//         fetchReservations();
//       } catch (err) {
//         console.error(err);
//       }
//     },
//   });

//   const toggle = () => {
//     if (modal) {
//       setModal(false);
//       setReservation(null);
//     } else {
//       setModal(true);
//     }
//   };

//   const handleEditClick = (row) => {
//     setReservation(row);
//     setIsEdit(true);
//     toggle();
//   };

//   const handleDeleteClick = (row) => {
//     setReservation(row);
//     setDeleteModal(true);
//   };

//   const handleDeleteReservation = async () => {
//     try {
//       if (reservation && reservation.id) {
//         await del(`/api/reservations/${reservation.id}`);
//           fetchReservations();
//       }
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setDeleteModal(false);
//     }
//   };

//   const columns = useMemo(
//     () => [
//       {
//         header: "Name",
//         accessorKey: "fullName",
//          enableColumnFilter: false,
//         enableSorting: true,
//       },
//       {
//         header: "Phone",
//         accessorKey: "phoneNumber",
//          enableColumnFilter: false,
//         enableSorting: true,
//       },
//       {
//         header: "Email",
//         accessorKey: "email",
//          enableColumnFilter: false,
//         enableSorting: true,
//       },
//       {
//         header: "Guests",
//         accessorKey: "guests",
//          enableColumnFilter: false,
//         enableSorting: true,
//       },
//       {
//         header: "Date",
//         accessorKey: "date",
//          enableColumnFilter: false,
//         enableSorting: true,
//         cell: (cell) => moment(cell.getValue()).format("DD MMM YYYY"),
//       },
//       {
//         header: "Time",
//         accessorKey: "time",
//          enableColumnFilter: false,
//         enableSorting: true,
//       },
//       {
//         header: "Special Request",
//         accessorKey: "specialRequest",
//          enableColumnFilter: false,
//         enableSorting: true,
//       },
//       {
//         header: "Action",
//         accessorKey: "action",
//          enableColumnFilter: false,
//         enableSorting: true,
//         cell: (cellProps) => {
//           return (
//             <div className="d-flex gap-3">
//               <Link
//                 to="#"
//                 className="text-success"
//                 onClick={() => handleEditClick(cellProps.row.original)}
//               >
//                 <i className="mdi mdi-pencil font-size-18" id="edittooltip" />
//                 <UncontrolledTooltip placement="top" target="edittooltip">
//                   Edit
//                 </UncontrolledTooltip>
//               </Link>
//               <Link
//                 to="#"
//                 className="text-danger"
//                 onClick={() => handleDeleteClick(cellProps.row.original)}
//               >
//                 <i className="mdi mdi-delete font-size-18" id="deletetooltip" />
//                 <UncontrolledTooltip placement="top" target="deletetooltip">
//                   Delete
//                 </UncontrolledTooltip>
//               </Link>
//             </div>
//           );
//         },
//       },
//     ],
//     []
//   );

//   return (
//     <React.Fragment>
//       <DeleteModal
//         show={deleteModal}
//         onDeleteClick={handleDeleteReservation}
//         onCloseClick={() => setDeleteModal(false)}
//       />
//       <div className="page-content">
//         <div className="container-fluid">
//           <Breadcrumbs title="Reservations" breadcrumbItem="List" />
//           <Row>
//             {isLoading ? (
//               <Spinners setLoading={setLoading} />
//             ) : (
//               <Col xs="12">
//                 <Card>
//                   <CardBody>
//                     <TableContainer
//                       columns={columns}
//                       data={reservations || []}
//                       isGlobalFilter={true}
//                       isAddButton={true}
//                       isCustomPageSize={true}
//                       handleUserClick={() => {
//                         setIsEdit(false);
//                         setReservation(null);
//                         toggle();
//                       }}
//                       isPagination={true}
//                       SearchPlaceholder="search..."
//                       buttonClass="btn btn-success btn-rounded waves-effect waves-light mb-2 me-2 addOrder-modal"
//                       buttonName=" Add Reservation"
//                       tableClass="align-middle table-nowrap dt-responsive nowrap w-100 table-check dataTable no-footer dtr-inline"
//                       theadClass="table-light"
//                       pagination="pagination"
//                       paginationWrapper="dataTables_paginate paging_simple_numbers pagination-rounded"
//                     />
//                   </CardBody>
//                 </Card>
//               </Col>
//             )}
//           </Row>

//           {/* Modal */}
//           <Modal isOpen={modal} toggle={toggle}>
//             <ModalHeader toggle={toggle} tag="h4">
//               {!!isEdit ? "Edit Reservation" : "Add Reservation"}
//             </ModalHeader>
//             <ModalBody>
//               <Form
//                 onSubmit={(e) => {
//                   e.preventDefault();
//                   validation.handleSubmit();
//                   return false;
//                 }}
//               >
//                 <Row>
//                   <Col className="col-12">
//                     <div className="mb-3">
//                       <Label>Full Name</Label>
//                       <Input
//                         name="fullName"
//                         type="text"
//                         placeholder="Enter full name"
//                         onChange={validation.handleChange}
//                         onBlur={validation.handleBlur}
//                         value={validation.values.fullName || ""}
//                         invalid={
//                           validation.touched.fullName && validation.errors.fullName ? true : false
//                         }
//                       />
//                       <FormFeedback>{validation.errors.fullName}</FormFeedback>
//                     </div>
//                     <div className="mb-3">
//                       <Label>Phone Number</Label>
//                       <Input
//                         name="phoneNumber"
//                         type="text"
//                         placeholder="Enter phone number"
//                         onChange={validation.handleChange}
//                         onBlur={validation.handleBlur}
//                         value={validation.values.phoneNumber || ""}
//                         invalid={
//                           validation.touched.phoneNumber && validation.errors.phoneNumber
//                             ? true
//                             : false
//                         }
//                       />
//                       <FormFeedback>{validation.errors.phoneNumber}</FormFeedback>
//                     </div>
//                     <div className="mb-3">
//                       <Label>Email</Label>
//                       <Input
//                         name="email"
//                         type="email"
//                         placeholder="Enter email"
//                         onChange={validation.handleChange}
//                         onBlur={validation.handleBlur}
//                         value={validation.values.email || ""}
//                         invalid={validation.touched.email && validation.errors.email ? true : false}
//                       />
//                       <FormFeedback>{validation.errors.email}</FormFeedback>
//                     </div>
//                     <div className="mb-3">
//                       <Label>Guests</Label>
//                       <Input
//                         name="guests"
//                         type="number"
//                         placeholder="Number of guests"
//                         onChange={validation.handleChange}
//                         onBlur={validation.handleBlur}
//                         value={validation.values.guests || ""}
//                         invalid={validation.touched.guests && validation.errors.guests ? true : false}
//                       />
//                       <FormFeedback>{validation.errors.guests}</FormFeedback>
//                     </div>
//                     <div className="mb-3">
//                       <Label>Date</Label>
//                       <Flatpickr
//                         className="form-control d-block"
//                         name="date"
//                         options={{ dateFormat: "Y-m-d" }}
//                         onChange={(date) =>
//                           validation.setFieldValue("date", moment(date[0]).format("YYYY-MM-DD"))
//                         }
//                         value={validation.values.date}
//                       />
//                       <FormFeedback className="d-block">{validation.errors.date}</FormFeedback>
//                     </div>
//                     <div className="mb-3">
//                       <Label>Time</Label>
//                       <Input
//                         name="time"
//                         type="text"
//                         placeholder="Enter time"
//                         onChange={validation.handleChange}
//                         onBlur={validation.handleBlur}
//                         value={validation.values.time || ""}
//                         invalid={validation.touched.time && validation.errors.time ? true : false}
//                       />
//                       <FormFeedback>{validation.errors.time}</FormFeedback>
//                     </div>
//                     <div className="mb-3">
//                       <Label>Special Request</Label>
//                       <Input
//                         name="specialRequest"
//                         type="textarea"
//                         placeholder="Any special request?"
//                         onChange={validation.handleChange}
//                         onBlur={validation.handleBlur}
//                         value={validation.values.specialRequest || ""}
//                       />
//                     </div>
//                   </Col>
//                 </Row>
//                 <Row>
//                   <Col>
//                     <div className="text-end">
//                       <Button color="success" type="submit">
//                         Save
//                       </Button>
//                     </div>
//                   </Col>
//                 </Row>
//               </Form>
//             </ModalBody>
//           </Modal>
//         </div>
//       </div>
//       <ToastContainer />
//     </React.Fragment>
//   );
// };

// Reservations.propTypes = {
//   preGlobalFilteredRows: PropTypes.any,
// };

// export default Reservations;


import React, { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { isEmpty } from "lodash";
import "bootstrap/dist/css/bootstrap.min.css";
import TableContainer from "/src/components/Common/TableContainer";
import * as Yup from "yup";
import { useFormik } from "formik";
import Spinners from "/src/components/Common/Spinner";

// import components
import Breadcrumbs from "/src/components/Common/Breadcrumb";
import DeleteModal from "/src/components/Common/DeleteModal";

import { 
  Button, Col, Row, UncontrolledTooltip, 
  Modal, ModalHeader, ModalBody, Form, Input, 
  FormFeedback, Label, Card, CardBody, Badge 
} from "reactstrap";
import { ToastContainer } from "react-toastify";
import moment from "moment";

// Import Flatpickr
import "flatpickr/dist/themes/material_blue.css";
import Flatpickr from "react-flatpickr";
import { del, get, put, post } from "../../helpers/api_helper";

const Reservations = () => {
  document.title = "Reservations | Solara Admin";

  const [modal, setModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [reservation, setReservation] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);

  // Allowed statuses
  const STATUS_OPTIONS = ["pending", "approved", "rejected", "completed"];
  const STATUS_CLASS = {
    pending: "warning",
    approved: "success",
    rejected: "danger",
    completed: "primary",
  };

  // Fetch reservations
  const fetchReservations = async () => {
    try {
      setLoading(true);
      const data = await get("/api/reservations");
      // ensure status exists with default 'pending'
      const normalized = Array.isArray(data)
        ? data.map((r) => ({ ...r, status: r.status || "pending" }))
        : [];
      setReservations(normalized);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReservations();
  }, []);

  // validation
  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      fullName: (reservation && reservation.fullName) || "",
      phoneNumber: (reservation && reservation.phoneNumber) || "",
      email: (reservation && reservation.email) || "",
      guests: (reservation && reservation.guests) || "",
      date: (reservation && reservation.date) || "",
      time: (reservation && reservation.time) || "",
      specialRequest: (reservation && reservation.specialRequest) || "",
      status: (reservation && reservation.status) || "pending", // default pending
    },
    validationSchema: Yup.object({
      fullName: Yup.string().required("Please enter name"),
      phoneNumber: Yup.string().required("Please enter phone number"),
      email: Yup.string().email("Invalid email").required("Please enter email"),
      guests: Yup.number().required("Please enter number of guests"),
      date: Yup.string().required("Please select a date"),
      time: Yup.string().required("Please enter time"),
      status: Yup.string()
        .oneOf(STATUS_OPTIONS, "Invalid status")
        .required("Please select status"),
    }),
    onSubmit: async (values) => {
      try {
        if (isEdit && reservation) {
          // Update
          await put(`/api/reservations/${reservation.id}`, values);
        } else {
          // Create
          // ensure default status if UI didn't set it
          const payload = { ...values, status: values.status || "pending" };
          await post("/api/reservations", payload);
        }
        validation.resetForm();
        toggle();
        fetchReservations();
      } catch (err) {
        console.error(err);
      }
    },
  });

  const toggle = () => {
    if (modal) {
      setModal(false);
      setReservation(null);
    } else {
      setModal(true);
    }
  };

  const handleEditClick = (row) => {
    setReservation(row);
    setIsEdit(true);
    toggle();
  };

  const handleDeleteClick = (row) => {
    setReservation(row);
    setDeleteModal(true);
  };

  const handleDeleteReservation = async () => {
    try {
      if (reservation && reservation.id) {
        await del(`/api/reservations/${reservation.id}`);
        fetchReservations();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setDeleteModal(false);
    }
  };

  const columns = useMemo(
    () => [
      {
        header: "Name",
        accessorKey: "fullName",
        enableColumnFilter: false,
        enableSorting: true,
      },
      {
        header: "Phone",
        accessorKey: "phoneNumber",
        enableColumnFilter: false,
        enableSorting: true,
      },
      {
        header: "Email",
        accessorKey: "email",
        enableColumnFilter: false,
        enableSorting: true,
      },
      {
        header: "Guests",
        accessorKey: "guests",
        enableColumnFilter: false,
        enableSorting: true,
      },
      {
        header: "Date",
        accessorKey: "date",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cell) => moment(cell.getValue()).format("DD MMM YYYY"),
      },
      {
        header: "Time",
        accessorKey: "time",
        enableColumnFilter: false,
        enableSorting: true,
      },
      {
        header: "Status",
        accessorKey: "status",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cellProps) => {
          const status = (cellProps.row.original.status || "pending").toLowerCase();
          const cls = STATUS_CLASS[status] || "secondary";
          return (
            <Badge className={`font-size-12 badge-soft-${cls}`}>
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </Badge>
          );
        },
      },
      {
        header: "Special Request",
        accessorKey: "specialRequest",
        enableColumnFilter: false,
        enableSorting: true,
      },
      {
        header: "Action",
        accessorKey: "action",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cellProps) => {
          return (
            <div className="d-flex gap-3">
              <Link
                to="#"
                className="text-success"
                onClick={() => handleEditClick(cellProps.row.original)}
              >
                <i className="mdi mdi-pencil font-size-18" id="edittooltip" />
                <UncontrolledTooltip placement="top" target="edittooltip">
                  Edit
                </UncontrolledTooltip>
              </Link>
              <Link
                to="#"
                className="text-danger"
                onClick={() => handleDeleteClick(cellProps.row.original)}
              >
                <i className="mdi mdi-delete font-size-18" id="deletetooltip" />
                <UncontrolledTooltip placement="top" target="deletetooltip">
                  Delete
                </UncontrolledTooltip>
              </Link>
            </div>
          );
        },
      },
    ],
    []
  );

  return (
    <React.Fragment>
      <DeleteModal
        show={deleteModal}
        onDeleteClick={handleDeleteReservation}
        onCloseClick={() => setDeleteModal(false)}
      />
      <div className="page-content">
        <div className="container-fluid">
          <Breadcrumbs title="Reservations" breadcrumbItem="List" />
          <Row>
            {isLoading ? (
              <Spinners setLoading={setLoading} />
            ) : (
              <Col xs="12">
                <Card>
                  <CardBody>
                    <TableContainer
                      columns={columns}
                      data={reservations || []}
                      isGlobalFilter={true}
                      isAddButton={true}
                      isCustomPageSize={true}
                      handleUserClick={() => {
                        setIsEdit(false);
                        setReservation(null);
                        toggle();
                      }}
                      isPagination={true}
                      SearchPlaceholder="search..."
                      buttonClass="btn btn-success btn-rounded waves-effect waves-light mb-2 me-2 addOrder-modal"
                      buttonName=" Add Reservation"
                      tableClass="align-middle table-nowrap dt-responsive nowrap w-100 table-check dataTable no-footer dtr-inline"
                      theadClass="table-light"
                      pagination="pagination"
                      paginationWrapper="dataTables_paginate paging_simple_numbers pagination-rounded"
                    />
                  </CardBody>
                </Card>
              </Col>
            )}
          </Row>

          {/* Modal */}
          <Modal isOpen={modal} toggle={toggle}>
            <ModalHeader toggle={toggle} tag="h4">
              {!!isEdit ? "Edit Reservation" : "Add Reservation"}
            </ModalHeader>
            <ModalBody>
              <Form
                onSubmit={(e) => {
                  e.preventDefault();
                  validation.handleSubmit();
                  return false;
                }}
              >
                <Row>
                  <Col className="col-12">
                    <div className="mb-3">
                      <Label>Full Name</Label>
                      <Input
                        name="fullName"
                        type="text"
                        placeholder="Enter full name"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.fullName || ""}
                        invalid={
                          validation.touched.fullName && validation.errors.fullName ? true : false
                        }
                      />
                      <FormFeedback>{validation.errors.fullName}</FormFeedback>
                    </div>
                    <div className="mb-3">
                      <Label>Phone Number</Label>
                      <Input
                        name="phoneNumber"
                        type="text"
                        placeholder="Enter phone number"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.phoneNumber || ""}
                        invalid={
                          validation.touched.phoneNumber && validation.errors.phoneNumber
                            ? true
                            : false
                        }
                      />
                      <FormFeedback>{validation.errors.phoneNumber}</FormFeedback>
                    </div>
                    <div className="mb-3">
                      <Label>Email</Label>
                      <Input
                        name="email"
                        type="email"
                        placeholder="Enter email"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.email || ""}
                        invalid={validation.touched.email && validation.errors.email ? true : false}
                      />
                      <FormFeedback>{validation.errors.email}</FormFeedback>
                    </div>
                    <div className="mb-3">
                      <Label>Guests</Label>
                      <Input
                        name="guests"
                        type="number"
                        placeholder="Number of guests"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.guests || ""}
                        invalid={validation.touched.guests && validation.errors.guests ? true : false}
                      />
                      <FormFeedback>{validation.errors.guests}</FormFeedback>
                    </div>
                    <div className="mb-3">
                      <Label>Date</Label>
                      <Flatpickr
                        className="form-control d-block"
                        name="date"
                        options={{ dateFormat: "Y-m-d" }}
                        onChange={(date) =>
                          validation.setFieldValue("date", moment(date[0]).format("YYYY-MM-DD"))
                        }
                        value={validation.values.date}
                      />
                      <FormFeedback className="d-block">{validation.errors.date}</FormFeedback>
                    </div>
                    <div className="mb-3">
                      <Label>Time</Label>
                      <Input
                        name="time"
                        type="text"
                        placeholder="Enter time"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.time || ""}
                        invalid={validation.touched.time && validation.errors.time ? true : false}
                      />
                      <FormFeedback>{validation.errors.time}</FormFeedback>
                    </div>

                    <div className="mb-3">
                      <Label>Status</Label>
                      <Input
                        name="status"
                        type="select"
                        className="form-select"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.status || "pending"}
                      >
                        <option value="pending">Pending</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                        <option value="completed">Completed</option>
                      </Input>
                      {validation.touched.status && validation.errors.status ? (
                        <FormFeedback className="d-block">{validation.errors.status}</FormFeedback>
                      ) : null}
                    </div>

                    <div className="mb-3">
                      <Label>Special Request</Label>
                      <Input
                        name="specialRequest"
                        type="textarea"
                        placeholder="Any special request?"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.specialRequest || ""}
                      />
                    </div>
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <div className="text-end">
                      <Button color="success" type="submit">
                        Save
                      </Button>
                    </div>
                  </Col>
                </Row>
              </Form>
            </ModalBody>
          </Modal>
        </div>
      </div>
      <ToastContainer />
    </React.Fragment>
  );
};

Reservations.propTypes = {
  preGlobalFilteredRows: PropTypes.any,
};

export default Reservations;