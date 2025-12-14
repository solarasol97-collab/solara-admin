import React, { useEffect, useState, useMemo } from "react";
import PropTypes from "prop-types";
import * as Yup from "yup";
import { useFormik } from "formik";
import {
  Card,
  CardBody,
  Col,
  Container,
  Row,
  Modal,
  ModalHeader,
  ModalBody,
  UncontrolledTooltip,
  Input,
  FormFeedback,
  Label,
  Form,
  UncontrolledDropdown,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
} from "reactstrap";

// Components
import Breadcrumbs from "/src/components/Common/Breadcrumb";
import DeleteModal from "/src/components/Common/DeleteModal";
import TableContainer from "/src/components/Common/TableContainer";
import Spinners from "/src/components/Common/Spinner";

import { ToastContainer } from "react-toastify";
import { get, post, put, del } from "../../helpers/api_helper";
import moment from "moment";

const EcommerceCustomers = () => {
  document.title = "Customers | Solara Admin";

  const [isLoading, setLoading] = useState(false);
  const [modal, setModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [ordersModal, setOrdersModal] = useState(false);
  const [selectedOrders, setSelectedOrders] = useState([]);

  const handleOrdersClick = (user) => {
    setSelectedOrders(user.orders || []);
    setOrdersModal(true);
  };

  const toggleOrders = () => setOrdersModal(!ordersModal);

  // Fetch users
  useEffect(() => {
    setLoading(true);
    get("/api/users")
      .then((res) => {
        setUsers(res);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching customers:", err);
        setLoading(false);
      });
  }, []);

  // Formik + Yup validation
  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: (user && user.name) || "",
      email: (user && user.email) || "",
      role: (user && user.role) || "user",
      password: "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Please enter customer name"),
      email: Yup.string()
        .email("Invalid email")
        .required("Please enter customer email"),
      role: Yup.string().required("Please select role"),
      password: Yup.string().min(6, "Password must be at least 6 characters"),
      // .when([], {
      //   is: () => !isEdit, // require only on create
      //   then: Yup.string().required("Please enter a password"),
      // }),
    }),
    onSubmit: async (values) => {
      try {
        if (isEdit) {
          await put(`/api/users/${user.id}`, values);
        } else {
          await post("/api/users", values);
        }
        toggle();
        // Refresh user list
        const res = await get("/api/users");
        setUsers(res);
      } catch (err) {
        console.error("Error saving user:", err);
      }
    },
  });

  // Table columns
  const columns = useMemo(
    () => [
      {
        header: "#",
        accessorKey: "id",
        enableColumnFilter: false,
        cell: () => <input type="checkbox" className="form-check-input" />,
      },
      {
        header: "Name",
        accessorKey: "name",
        enableColumnFilter: false,
      },
      {
        header: "Email",
        accessorKey: "email",
        enableColumnFilter: false,
      },
      {
        header: "Role",
        accessorKey: "role",
        enableColumnFilter: false,
      },
      {
        header: "Created At",
        accessorKey: "createdAt",
        enableColumnFilter: false,
        cell: (cell) => moment(cell.getValue()).format("DD MMM YYYY"),
      },
      {
        header: "Action",
        enableColumnFilter: false,
        enableSorting: false,
        cell: (cellProps) => {
          return (
            <UncontrolledDropdown>
              <DropdownToggle tag="a" className="card-drop">
                <i className="mdi mdi-dots-horizontal font-size-18"></i>
              </DropdownToggle>

              <DropdownMenu className="dropdown-menu-end">
                <DropdownItem
                  onClick={() => {
                    const data = cellProps.row.original;
                    setUser(data);
                    setIsEdit(true);
                    toggle();
                    // handleCustomerClick(customerData);
                  }}
                >
                  <i className="mdi mdi-pencil font-size-16 text-success me-1"></i>
                  Edit
                </DropdownItem>

                <DropdownItem
                  onClick={() => {
                    const customerData = cellProps.row.original;
                    onClickDelete(customerData);
                  }}
                >
                  <i className="mdi mdi-trash-can font-size-16 text-danger me-1"></i>
                  Delete
                </DropdownItem>

                <DropdownItem
                  onClick={() => {
                    const customerData = cellProps.row.original;
                    handleOrdersClick(customerData);
                  }}
                >
                  <i className="mdi mdi-file-document font-size-16 text-primary me-1"></i>
                  Orders
                </DropdownItem>
              </DropdownMenu>
            </UncontrolledDropdown>
          );
        },
      },
    ],
    []
  );

  // Modal toggle
  const toggle = () => {
    setModal(!modal);
    if (!modal) return; // closing
    setUser(null);
    setIsEdit(false);
    validation.resetForm();
  };

  // Delete user
  const [deleteModal, setDeleteModal] = useState(false);
  const onClickDelete = (user) => {
    setUser(user);
    setDeleteModal(true);
  };

  const handleDeleteUser = async () => {
    if (user && user.id) {
      try {
        await del(`/api/users/${user.id}`);
        setUsers(users.filter((u) => u.id !== user.id));
      } catch (err) {
        console.error("Error deleting user:", err);
      }
      setDeleteModal(false);
    }
  };

  const handleUserClicks = () => {
    setIsEdit(false);
    toggle();
  };

  return (
    <React.Fragment>
      <DeleteModal
        show={deleteModal}
        onDeleteClick={handleDeleteUser}
        onCloseClick={() => setDeleteModal(false)}
      />
      <div className="page-content">
        <Container fluid>
          <Breadcrumbs title="Customers" breadcrumbItem="List" />
          <Row>
            {isLoading ? (
              <Spinners setLoading={setLoading} />
            ) : (
              <Col xs="12">
                <Card>
                  <CardBody>
                    <TableContainer
                      columns={columns}
                      data={users || []}
                      isGlobalFilter={true}
                      isAddButton={true}
                      isPagination={true}
                      isCustomPageSize={true}
                      handleUserClick={handleUserClicks}
                      buttonClass="btn btn-success btn-rounded waves-effect waves-light mb-2 me-2"
                      buttonName="New Customer"
                      paginationWrapper="dataTables_paginate paging_simple_numbers pagination-rounded"
                      tableClass="align-middle table-nowrap dt-responsive nowrap w-100 dataTable no-footer dtr-inline"
                      theadClass="table-light"
                      pagination="pagination"
                      SearchPlaceholder="search..."
                    />
                  </CardBody>
                </Card>
              </Col>
            )}
          </Row>

          {/* Modal for Create/Edit */}
          <Modal isOpen={modal} toggle={toggle}>
            <ModalHeader toggle={toggle} tag="h4">
              {isEdit ? "Edit Customer" : "Add Customer"}
            </ModalHeader>
            <ModalBody>
              <Form
                onSubmit={(e) => {
                  e.preventDefault();
                  validation.handleSubmit();
                }}
              >
                <Row>
                  <Col className="col-12">
                    <div className="mb-3">
                      <Label className="form-label">Name</Label>
                      <Input
                        name="name"
                        type="text"
                        placeholder="Enter customer name"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.name || ""}
                        invalid={
                          validation.touched.name && validation.errors.name
                            ? true
                            : false
                        }
                      />
                      {validation.touched.name && validation.errors.name ? (
                        <FormFeedback type="invalid">
                          {validation.errors.name}
                        </FormFeedback>
                      ) : null}
                    </div>

                    <div className="mb-3">
                      <Label className="form-label">Email</Label>
                      <Input
                        name="email"
                        type="email"
                        placeholder="Enter user email"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.email || ""}
                        invalid={
                          validation.touched.email && validation.errors.email
                            ? true
                            : false
                        }
                      />
                      {validation.touched.email && validation.errors.email ? (
                        <FormFeedback type="invalid">
                          {validation.errors.email}
                        </FormFeedback>
                      ) : null}
                    </div>

                    <div className="mb-3">
                      <Label className="form-label">Role</Label>
                      <Input
                        type="select"
                        name="role"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.role || "user"}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </Input>
                    </div>

                    {!isEdit && (
                      <div className="mb-3">
                        <Label className="form-label">Password</Label>
                        <Input
                          name="password"
                          type="password"
                          placeholder="Enter password"
                          onChange={validation.handleChange}
                          onBlur={validation.handleBlur}
                          value={validation.values.password || ""}
                          invalid={
                            validation.touched.password &&
                            validation.errors.password
                              ? true
                              : false
                          }
                        />
                        {validation.touched.password &&
                        validation.errors.password ? (
                          <FormFeedback type="invalid">
                            {validation.errors.password}
                          </FormFeedback>
                        ) : null}
                      </div>
                    )}
                  </Col>
                </Row>
                <Row>
                  <Col>
                    <div className="text-end">
                      <button
                        type="submit"
                        className="btn btn-success save-customer"
                      >
                        Save
                      </button>
                    </div>
                  </Col>
                </Row>
              </Form>
            </ModalBody>
          </Modal>

          {/* Modal for Customer Orders */}
          <Modal isOpen={ordersModal} toggle={toggleOrders} size="lg">
            <ModalHeader toggle={toggleOrders}> Orders</ModalHeader>
            <ModalBody>
              {selectedOrders.length > 0 ? (
                <TableContainer
                  columns={[
                    {
                      header: "Order ID",
                      accessorKey: "id",
                      enableColumnFilter: false,
                    },
                    {
                      header: "Total Amount",
                      accessorKey: "totalAmount",
                      enableColumnFilter: false,
                      cell: ({ row }) => (
                        <span className="fw-bold text-success">
                          ${row.original.totalAmount.toFixed(2)}
                        </span>
                      ),
                    },
                    {
                      header: "Status",
                      accessorKey: "status",
                      enableColumnFilter: false,
                      cell: ({ row }) => {
                        const status = row.original.status;
                        let badgeClass = "badge bg-secondary"; // default
                        if (status === "pending")
                          badgeClass = "badge bg-warning text-dark";
                        if (status === "success")
                          badgeClass = "badge bg-success";
                        if (status === "failed") badgeClass = "badge bg-danger";

                        return (
                          <span
                            style={{ textTransform: "capitalize" }}
                            className={badgeClass}
                          >
                            {status}
                          </span>
                        );
                      },
                    },
                    {
                      header: "Created At",
                      accessorKey: "createdAt",
                      enableColumnFilter: false,
                    },
                  ]}
                  data={selectedOrders}
                  isPagination={false}
                  tableClass="align-middle table-nowrap dt-responsive nowrap w-100 dataTable no-footer dtr-inline"
                  theadClass="table-light"
                />
              ) : (
                <p>No orders found for this user.</p>
              )}
            </ModalBody>
          </Modal>
          
        </Container>
      </div>
      <ToastContainer />
    </React.Fragment>
  );
};

EcommerceCustomers.propTypes = {
  users: PropTypes.array,
};

export default EcommerceCustomers;
