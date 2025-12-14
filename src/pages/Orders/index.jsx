


// import React, { useEffect, useMemo, useState } from "react";
// import PropTypes from "prop-types";
// import { Link } from "react-router-dom";
// import { isEmpty } from "lodash";
// import "bootstrap/dist/css/bootstrap.min.css";
// import TableContainer from "/src/components/Common/TableContainer";
// import * as Yup from "yup";
// import { useFormik } from "formik";
// import Spinners from "/src/components/Common/Spinner";

// //import components
// import Breadcrumbs from "/src/components/Common/Breadcrumb";
// import DeleteModal from "/src/components/Common/DeleteModal";


// import { createSelector } from "reselect";
// import OrdersModal from "./OrdersModal";

// import { Button, Col, Row, UncontrolledTooltip, Modal, ModalHeader, ModalBody, Form, Input, FormFeedback, Label, Card, CardBody, FormGroup, Badge } from "reactstrap";
// import { ToastContainer } from "react-toastify";
// import moment from "moment";
// import { get, post, put, del } from "../../helpers/api_helper";

// //Import Flatepicker
// import "flatpickr/dist/themes/material_blue.css";
// import Flatpickr from "react-flatpickr";
// import axios from "axios";

// const EcommerceOrder = () => {
//   //meta title
//   document.title = "Orders | Solara Admin";

//   const [modal, setModal] = useState(false);
//   const [modal1, setModal1] = useState(false);
//   const [isEdit, setIsEdit] = useState(false);

//   const [order, setOrder] = useState(null);
//   const [orders, setOrders] = useState(null);


//       // Fetch users
//   useEffect(() => {
//     setLoading(true);
//     get("/api/admin/orders")
//       .then((res) => {
//         setOrders(res?.orders);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching Orders:", err);
//         setLoading(false);
//       });
//          // setOrders(orderList);
//       // setLoading(false);
//   }, []);
   

//   // validation
//   const validation = useFormik({
//     // enableReinitialize : use this flag when initial values needs to be changed
//     enableReinitialize: true,

//     initialValues: {
//       orderId: (order && order.orderId) || '',
//       billingName: (order && order.billingName) || '',
//       orderDate: (order && order.orderDate) || '',
//       total: (order && order.total) || '',
//       paymentStatus: (order && order.paymentStatus) || 'Paid',
//       badgeClass: (order && order.badgeClass) || 'success',
//       paymentMethod: (order && order.paymentMethod) || 'Mastercard',
//     },
//     validationSchema: Yup.object({
//       orderId: Yup.string()
//         .matches(
//           /[0-9\.\-\s+\/()]+/,
//           "Please Enter Valid Order Id"
//         ).required("Please Enter Your Order Id"),
//       billingName: Yup.string().required("Please Enter Your Billing Name"),
//       orderDate: Yup.string().required("Please Enter Your Order Date"),
//       total: Yup.string().matches(
//         /[0-9\.\-\s+\/()]+/,
//         "Please Enter Valid Amount"
//       ).required("Total Amount"),
//       paymentStatus: Yup.string().required("Please Enter Your Payment Status"),
//       badgeClass: Yup.string().required("Please Enter Your Badge Class"),
//       paymentMethod: Yup.string().required("Please Enter Your Payment Method"),
//     }),
//     onSubmit: (values) => {
//       if (isEdit) {
//         const updateOrder = {
//           id: order ? order.id : 0,
//           orderId: values.orderId,
//           billingName: values.billingName,
//           orderDate: values.orderDate,
//           total: values.total,
//           paymentStatus: values.paymentStatus,
//           paymentMethod: values.paymentMethod,
//           badgeClass: values.badgeClass,
//         };
//         // update order
//         // Call update order API
//         validation.resetForm();
//       } else {
//         const newOrder = {
//           id: Math.floor(Math.random() * (30 - 20)) + 20,
//           orderId: values["orderId"],
//           billingName: values["billingName"],
//           orderDate: values["orderDate"],
//           total: values["total"],
//           paymentStatus: values["paymentStatus"],
//           paymentMethod: values["paymentMethod"],
//           badgeClass: values["badgeClass"],
//         };
//         // save new order
//         // Call add order API
//         validation.resetForm();
//       }
//       toggle();
//     },
//   });
//   const [transaction, setTransaction] = useState("")

//   const toggleViewModal = () => setModal1(!modal1);

 

//   const [isLoading, setLoading] = useState(false)

//   useEffect(() => {
//     if (orders && !orders.length) {
//       // Call Get Orders Api
//     }
//   }, [orders]);

//   useEffect(() => {
//     setOrder(orders);
//   }, [orders]);

//   useEffect(() => {
//     if (!isEmpty(orders) && !!isEdit) {
//       setOrder(orders);
//       setIsEdit(false);
//     }
//   }, [orders]);

//   const toggle = () => {
//     if (modal) {
//       setModal(false);
//       setOrder(null);
//     } else {
//       setModal(true);
//     }
//   };

//   const handleOrderClick = (arg) => {
//     const order = arg;
//     setOrder({
//       id: order.id,
//       orderId: order.orderId,
//       billingName: order.billingName,
//       orderDate: order.orderDate,
//       total: order.total,
//       paymentStatus: order.paymentStatus,
//       paymentMethod: order.paymentMethod,
//       badgeClass: order.badgeClass,
//     });

//     setIsEdit(true);

//     toggle();
//   };

//   //delete order
//   const [deleteModal, setDeleteModal] = useState(false);

//   const onClickDelete = (order) => {
//     setOrder(order);
//     setDeleteModal(true);
//   };

//   const handleDeleteOrder = () => {
//     if (order && order.id) {
//       // Call delete order API
//       setDeleteModal(false);
//       setOrder("");
//     }
//   };
//   const handleOrderClicks = () => {
//     setOrder("");
//     setIsEdit(false);
//     toggle();
//   };

//   const columns = useMemo(
//     () => [
//       {
//         header: () => {
//           return (
//             <FormGroup check className="font-size-16">
//               <Label check>
//                 <Input type="checkbox" id="checkAll" />
//               </Label>
//             </FormGroup>
//           )
//         },
//         accessorKey: "id",
//         cell: () => (
//           <FormGroup check className="font-size-16">
//             <Label check>
//               <Input type="checkbox" id="checkAll" />
//             </Label>
//           </FormGroup>
//         ),
//         enableColumnFilter: false,
//         enableSorting: true,
//       },
//       {
//         header: 'Order ID',
//         accessorKey: 'id',
//         enableColumnFilter: false,
//         enableSorting: true,
//         cell: (cellProps) => {
//           return <Link to="#" className="text-body fw-bold">{cellProps.row.original.id}</Link>
//         }
//       },
//       {
//         header: 'Customer Name',
//         accessorKey: 'user.name',
//         enableColumnFilter: false,
//         enableSorting: true,
//       },
//       {
//         header: 'Date',
//         accessorKey: 'createdAt',
//         enableColumnFilter: false,
//         enableSorting: true,
//           cell: (cell) => moment(cell.getValue()).format("DD MMM YYYY"),
//       },
//       {
//         header: 'Total',
//         accessorKey: 'totalAmount',
//         enableColumnFilter: false,
//         enableSorting: true,
//         cell: (cellProps) => {
//           return `$ ${cellProps.row.original.totalAmount}`;
//         }
//       },
//       {
//         header: 'Order Status',
//         accessorKey: 'status',
//         enableColumnFilter: false,
//         enableSorting: true,
//         cell: (cellProps) => {
//           return <Badge
//             className={"font-size-12 badge-soft-" +
//               (cellProps.row.original.status === "Completed" ? "success" : "danger" && cellProps.row.original.status === "Pending" ? "warning" : "danger")}
//           >
//             {cellProps.row.original.status}
//           </Badge>;
//         }
//       },
//       // {
//       //   header: 'Payment Method',
//       //   accessorKey: 'paymentMethod',
//       //   enableColumnFilter: false,
//       //   enableSorting: true,
//       //   cell: (cellProps) => {
//       //     return <span>
//       //       <i
//       //         className={
//       //           (cellProps.row.original.paymentMethod === "Paypal" ? "fab fa-cc-paypal me-1" : "" ||
//       //             cellProps.row.original.paymentMethod === "COD" ? "fab fas fa-money-bill-alt me-1" : "" ||
//       //               cellProps.row.original.paymentMethod === "Mastercard" ? "fab fa-cc-mastercard me-1" : "" ||
//       //                 cellProps.row.original.paymentMethod === "Visa" ? "fab fa-cc-visa me-1" : ""
//       //           )}
//       //       />{" "}
//       //       {cellProps.row.original.paymentMethod}
//       //     </span>;
//       //   }
//       // },
//       {
//         header: 'View Details',
//         enableColumnFilter: false,
//         enableSorting: false,
//         cell: (cellProps) => {
//           return (
//             <Button
//               type="button"
//               color="primary"
//               className="btn-sm btn-rounded"
//               onClick={() => {
//                 const orderData = cellProps.row.original; toggleViewModal(orderData);
//                 setTransaction(cellProps.row.original)
//               }}
//             >
//               View Details
//             </Button>);
//         }
//       },
//       {
//         header: 'Action',
//         accessorKey: 'action',
//         enableColumnFilter: false,
//         enableSorting: false,
//         cell: (cellProps) => {
//           return (
//             <div className="d-flex gap-3">
//               {/* <Link
//                 to="#"
//                 className="text-success"
//                 onClick={() => {
//                   const orderData = cellProps.row.original;
//                   handleOrderClick(orderData);
//                 }}
//               >
//                 <i className="mdi mdi-pencil font-size-18" id="edittooltip" />
//                 <UncontrolledTooltip placement="top" target="edittooltip">
//                   Edit
//                 </UncontrolledTooltip>
//               </Link> */}
//               <Link
//                 to="#"
//                 className="text-danger"
//                 onClick={() => {
//                   const orderData = cellProps.row.original; onClickDelete(orderData);
//                 }}>
//                 <i className="mdi mdi-delete font-size-18" id="deletetooltip" />
//                 <UncontrolledTooltip placement="top" target="deletetooltip">
//                   Delete
//                 </UncontrolledTooltip>
//               </Link>
//             </div>
//           );
//         }
//       },
//     ],
//     [handleOrderClick, toggleViewModal]
//   );

//   return (
//     <React.Fragment>
//       <OrdersModal isOpen={modal1} toggle={toggleViewModal} transaction={transaction} />
//       <DeleteModal
//         show={deleteModal}
//         onDeleteClick={handleDeleteOrder}
//         onCloseClick={() => setDeleteModal(false)}
//       />
//       <div className="page-content">
//         <div className="container-fluid">
//           <Breadcrumbs title="Orders" breadcrumbItem="List" />
//           <Row>
//             {
//               isLoading ? <Spinners setLoading={setLoading} />
//                 :
//                 <Col xs="12">
//                   <Card>
//                     <CardBody>
//                       <TableContainer
//                         columns={columns}
//                         data={orders || []}
//                         isGlobalFilter={true}
//                         isAddButton={false}
//                         isCustomPageSize={true}
//                         handleUserClick={handleOrderClicks}
//                         isPagination={true}
//                         SearchPlaceholder="search..."
//                         buttonClass="btn btn-success btn-rounded waves-effect waves-light mb-2 me-2 addOrder-modal"
//                         // buttonName=" Add New Order"
//                         tableClass="align-middle table-nowrap dt-responsive nowrap w-100 table-check dataTable no-footer dtr-inline"
//                         theadClass="table-light"
//                         pagination="pagination"
//                         paginationWrapper="dataTables_paginate paging_simple_numbers pagination-rounded"
//                       />
//                     </CardBody>
//                   </Card>
//                 </Col>
//             }
//           </Row>
//           <Modal isOpen={modal} toggle={toggle}>
//             <ModalHeader toggle={toggle} tag="h4">
//               {!!isEdit ? "Edit Order" : "Add Order"}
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
//                       <Label>Order Id</Label>
//                       <Input
//                         name="orderId"
//                         type="text"
//                         placeholder="Insert Order Id"
//                         onChange={validation.handleChange}
//                         onBlur={validation.handleBlur}
//                         value={validation.values.orderId || ""}
//                         invalid={
//                           validation.touched.orderId && validation.errors.orderId ? true : false
//                         }
//                       />
//                       {validation.touched.orderId && validation.errors.orderId ? (
//                         <FormFeedback type="invalid">{validation.errors.orderId}</FormFeedback>
//                       ) : null}
//                     </div>
//                     <div className="mb-3">
//                       <Label>Billing Name</Label>
//                       <Input
//                         name="billingName"
//                         type="text"
//                         placeholder="Insert Billing Name"
//                         validate={{
//                           required: { value: true },
//                         }}
//                         onChange={validation.handleChange}
//                         onBlur={validation.handleBlur}
//                         value={validation.values.billingName || ""}
//                         invalid={
//                           validation.touched.billingName && validation.errors.billingName ? true : false
//                         }
//                       />
//                       {validation.touched.billingName && validation.errors.billingName ? (
//                         <FormFeedback type="invalid">{validation.errors.billingName}</FormFeedback>
//                       ) : null}
//                     </div>
//                     <div className="mb-3">
//                       <Label>Order Date</Label>
//                       <Flatpickr
//                         className="form-control d-block"
//                         name="orderDate"
//                         placeholder="Select time"
//                         options={{
//                           dateFormat: 'd M, Y',
//                         }}
//                         onChange={(date) => validation.setFieldValue("orderDate", moment(date[0]).format("DD MMMM, YYYY"))}
//                         value={validation.values.orderDate}
//                       />
//                       {validation.touched.orderDate && validation.errors.orderDate ? (
//                         <FormFeedback type="invalid" className="d-block">{validation.errors.orderDate}</FormFeedback>
//                       ) : null}
//                     </div>
//                     <div className="mb-3">
//                       <Label>Total</Label>
//                       <Input
//                         name="total"
//                         type="text"
//                         placeholder="Insert Total Amount"
//                         onChange={validation.handleChange}
//                         onBlur={validation.handleBlur}
//                         value={validation.values.total || ""}
//                         invalid={
//                           validation.touched.total && validation.errors.total ? true : false
//                         }
//                       />
//                       {validation.touched.total && validation.errors.total ? (
//                         <FormFeedback type="invalid">{validation.errors.total}</FormFeedback>
//                       ) : null}
//                     </div>
//                     <div className="mb-3">
//                       <Label>Payment Status</Label>
//                       <Input
//                         name="paymentStatus"
//                         type="select"
//                         className="form-select"
//                         onChange={validation.handleChange}
//                         onBlur={validation.handleBlur}
//                         value={
//                           validation.values.paymentStatus || ""
//                         }
//                       >
//                         <option>Paid</option>
//                         <option>Chargeback</option>
//                         <option>Refund</option>
//                       </Input>
//                       {validation.touched.paymentStatus && validation.errors.paymentStatus ? (
//                         <FormFeedback type="invalid" className="d-block">{validation.errors.paymentStatus}</FormFeedback>
//                       ) : null}
//                     </div>
//                     <div className="mb-3">
//                       <Label>Badge Class</Label>
//                       <Input
//                         name="badgeClass"
//                         type="select"
//                         className="form-select"
//                         onChange={validation.handleChange}
//                         onBlur={validation.handleBlur}
//                         value={validation.values.badgeClass || ""}
//                       >
//                         <option>success</option>
//                         <option>danger</option>
//                         <option>warning</option>
//                       </Input>
//                       {validation.touched.badgeClass && validation.errors.badgeClass ? (
//                         <FormFeedback type="invalid" className="d-block">{validation.errors.badgeClass}</FormFeedback>
//                       ) : null}
//                     </div>
//                     <div className="mb-3">
//                       <Label>Payment Method</Label>
//                       <Input
//                         name="paymentMethod"
//                         type="select"
//                         className="form-select"
//                         onChange={validation.handleChange}
//                         onBlur={validation.handleBlur}
//                         value={
//                           validation.values.paymentMethod || ""
//                         }
//                       >
//                         <option>Mastercard</option>
//                         <option>Visa</option>
//                         <option>Paypal</option>
//                         <option>COD</option>
//                       </Input>
//                       {validation.touched.paymentMethod && validation.errors.paymentMethod ? (
//                         <FormFeedback type="invalid" className="d-block">{validation.errors.paymentMethod}</FormFeedback>
//                       ) : null}
//                     </div>
//                   </Col>
//                 </Row>
//                 <Row>
//                   <Col>
//                     <div className="text-end">
//                       <Button color="success"
//                         type="submit"
//                         className="save-user"
//                       >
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
// }
// EcommerceOrder.propTypes = {
//   preGlobalFilteredRows: PropTypes.any,
// };

// export default EcommerceOrder;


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
import OrdersModal from "./OrdersModal";

import {
  Button,
  Col,
  Row,
  UncontrolledTooltip,
  Modal,
  ModalHeader,
  ModalBody,
  Form,
  Input,
  FormFeedback,
  Label,
  Card,
  CardBody,
  FormGroup,
  Badge,
} from "reactstrap";
import { ToastContainer } from "react-toastify";
import moment from "moment";
import { get, post, put, del } from "../../helpers/api_helper";

// Import Flatpickr
import "flatpickr/dist/themes/material_blue.css";
import Flatpickr from "react-flatpickr";

const EcommerceOrder = () => {
  document.title = "Orders | Solara Admin";

  const [modal, setModal] = useState(false);
  const [modal1, setModal1] = useState(false);
  const [isEdit, setIsEdit] = useState(false);

  const [order, setOrder] = useState(null);
  const [orders, setOrders] = useState(null);
  const [transaction, setTransaction] = useState("");
  const [isLoading, setLoading] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);

  // match Prisma OrderType enum: takeaway, delivery, parking
  const ORDER_TYPE_OPTIONS = ["takeaway", "delivery", "parking"];
  // order status suggestions (extend as needed)
  const ORDER_STATUS_OPTIONS = ["pending", "paid", "shipped", "completed", "cancelled"];

  // Fetch orders and normalize defaults
  useEffect(() => {
    setLoading(true);
    get("/api/admin/orders")
      .then((res) => {
        const raw = res?.orders || [];
        const normalized = Array.isArray(raw)
          ? raw.map((o) => ({
              ...o,
              status: (o.status || "pending").toString(),
              orderType: (o.orderType || "delivery").toString(),
            }))
          : [];
        setOrders(normalized);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching Orders:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (orders && !orders.length) {
      // no-op or additional fetch if necessary
    }
  }, [orders]);

  useEffect(() => {
    setOrder(orders);
  }, [orders]);

  useEffect(() => {
    if (!isEmpty(orders) && !!isEdit) {
      setOrder(orders);
      setIsEdit(false);
    }
  }, [orders]);

  const toggle = () => {
    if (modal) {
      setModal(false);
      setOrder(null);
    } else {
      setModal(true);
    }
  };

  const toggleViewModal = () => setModal1(!modal1);

  const handleOrderClick = (arg) => {
    const o = arg;
    setOrder({
      id: o.id,
      orderId: o.id,
      billingName: o.user.name,
      orderDate: o.createdAt,
      total: o.total || o.totalAmount,
      paymentStatus: o.paymentStatus,
      paymentMethod: o.paymentMethod,
      // badgeClass: o.badgeClass,
      status: o.status || "pending",
      orderType: o.orderType || "delivery",
    });

    setIsEdit(true);
    toggle();
  };

  const onClickDelete = (o) => {
    setOrder(o);
    setDeleteModal(true);
  };

  const handleDeleteOrder = async () => {
    if (order && order.id) {
      try {
        await del(`/api/admin/orders/${order.id}`);
        // refresh
        const res = await get("/api/admin/orders");
        setOrders((res?.orders || []).map((o) => ({ ...o, status: o.status || "pending", orderType: o.orderType || "delivery" })));
      } catch (err) {
        console.error(err);
      } finally {
        setDeleteModal(false);
        setOrder(null);
      }
    }
  };

  const handleOrderClicks = () => {
    setOrder("");
    setIsEdit(false);
    toggle();
  };

  // form validation and submit
  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      orderId: (order && order.orderId) || "",
      billingName: (order && order.billingName) || "",
      orderDate: (order && order.orderDate) || "",
      total: (order && order.total) || "",
      paymentStatus: (order && order.paymentStatus) || "Paid",
      // badgeClass: (order && order.badgeClass) || "success",
      paymentMethod: (order && order.paymentMethod) || "Mastercard",
      status: (order && order.status) || "pending",
      orderType: (order && order.orderType) || "delivery",
    },
    validationSchema: Yup.object({
      orderId: Yup.string()
        .matches(/[0-9\.\-\s+\/()]+/, "Please Enter Valid Order Id")
        .required("Please Enter Your Order Id"),
      billingName: Yup.string().required("Please Enter Your Billing Name"),
      orderDate: Yup.string().required("Please Enter Your Order Date"),
      total: Yup.string()
        .matches(/[0-9\.\-\s+\/()]+/, "Please Enter Valid Amount")
        .required("Total Amount"),
      paymentStatus: Yup.string().required("Please Enter Your Payment Status"),
      // badgeClass: Yup.string().required("Please Enter Your Badge Class"),
      paymentMethod: Yup.string().required("Please Enter Your Payment Method"),
      status: Yup.string().oneOf(ORDER_STATUS_OPTIONS, "Invalid status").required(),
      orderType: Yup.string().oneOf(ORDER_TYPE_OPTIONS, "Invalid order type").required(),
    }),
    onSubmit: async (values) => {
      try {
        const payload = {
          orderId: values.orderId,
          billingName: values.billingName,
          orderDate: values.orderDate,
          totalAmount: values.total,
          paymentStatus: values.paymentStatus,
          paymentMethod: values.paymentMethod,
          // badgeClass: values.badgeClass,
          status: values.status,
          orderType: values.orderType,
        };

        if (isEdit && order && order.id) {
          await put(`/api/admin/orders/${order.id}`, payload);
        } else {
          await post("/api/admin/orders", payload);
        }

        const res = await get("/api/admin/orders");
        setOrders((res?.orders || []).map((o) => ({ ...o, status: o.status || "pending", orderType: o.orderType || "delivery" })));
        validation.resetForm();
        toggle();
      } catch (err) {
        console.error(err);
      }
    },
  });

  const columns = useMemo(
    () => [
      {
        header: () => (
          <FormGroup check className="font-size-16">
            <Label check>
              <Input type="checkbox" id="checkAll" />
            </Label>
          </FormGroup>
        ),
        accessorKey: "id",
        cell: () => (
          <FormGroup check className="font-size-16">
            <Label check>
              <Input type="checkbox" id="checkAllRow" />
            </Label>
          </FormGroup>
        ),
        enableColumnFilter: false,
        enableSorting: true,
      },
      {
        header: "Order ID",
        accessorKey: "id",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cellProps) => <Link to="#" className="text-body fw-bold">{cellProps.row.original.id}</Link>,
      },
      {
        header: "Customer Name",
        accessorKey: "user.name",
        enableColumnFilter: false,
        enableSorting: true,
      },
       {
        header: "Customer Email",
        accessorKey: "user.email",
        enableColumnFilter: false,
        enableSorting: true,
      },
       {
        header: "Customer Phone",
        accessorKey: "shippingAddress.phone",
        enableColumnFilter: false,
        enableSorting: true,
      },
      
      {
        header: "Date",
        accessorKey: "createdAt",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cell) => moment(cell.getValue()).format("DD MMM YYYY"),
      },
      {
        header: "Total",
        accessorKey: "totalAmount",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cellProps) => `$ ${cellProps.row.original.totalAmount}`,
      },
      {
        header: "Order Type",
        accessorKey: "orderType",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cellProps) => {
          const t = (cellProps.row.original.orderType || "delivery").toString().toLowerCase();
          const colorMap = {
            delivery: "primary",
            takeaway: "info",
            parking: "secondary",
          };
          const color = colorMap[t] || "light";
          return (
            <Badge pill className={`font-size-12 badge-soft-${color} text-capitalize px-3 py-1`}>
              {t}
            </Badge>
          );
        },
      },
      {
        header: "Order Status",
        accessorKey: "status",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cellProps) => {
          const s = (cellProps.row.original.status || "pending").toString().toLowerCase();
          const cls =
            s === "completed" ? "success" :
            s === "pending" ? "warning" :
            s === "paid" ? "success" :
            s === "shipped" ? "info" : "danger";
          return <Badge className={"font-size-12 badge-soft-" + cls}>{s.charAt(0).toUpperCase() + s.slice(1)}</Badge>;
        },
      },
      {
        header: "View Details",
        enableColumnFilter: false,
        enableSorting: false,
        cell: (cellProps) => (
          <Button
            type="button"
            color="primary"
            className="btn-sm btn-rounded"
            onClick={() => {
              const orderData = cellProps.row.original;
              toggleViewModal();
              setTransaction(orderData);
            }}
          >
            View Details
          </Button>
        ),
      },
      {
        header: "Action",
        accessorKey: "action",
        enableColumnFilter: false,
        enableSorting: false,
        cell: (cellProps) => (
          <div className="d-flex gap-3">
            <Link
              to="#"
              className="text-success"
              onClick={() => {
                const orderData = cellProps.row.original;
                handleOrderClick(orderData);
              }}
            >
              <i className="mdi mdi-pencil font-size-18" id={`edittooltip-${cellProps.row.original.id}`} />
              <UncontrolledTooltip placement="top" target={`edittooltip-${cellProps.row.original.id}`}>
                Edit
              </UncontrolledTooltip>
            </Link>
            <Link
              to="#"
              className="text-danger"
              onClick={() => {
                const orderData = cellProps.row.original;
                onClickDelete(orderData);
              }}
            >
              <i className="mdi mdi-delete font-size-18" id={`deletetooltip-${cellProps.row.original.id}`} />
              <UncontrolledTooltip placement="top" target={`deletetooltip-${cellProps.row.original.id}`}>
                Delete
              </UncontrolledTooltip>
            </Link>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <React.Fragment>
      <OrdersModal isOpen={modal1} toggle={toggleViewModal} transaction={transaction} />
      <DeleteModal show={deleteModal} onDeleteClick={handleDeleteOrder} onCloseClick={() => setDeleteModal(false)} />
      <div className="page-content">
        <div className="container-fluid">
          <Breadcrumbs title="Orders" breadcrumbItem="List" />
          <Row>
            {isLoading ? (
              <Spinners setLoading={setLoading} />
            ) : (
              <Col xs="12">
                <Card>
                  <CardBody>
                    <TableContainer
                      columns={columns}
                      data={orders || []}
                      isGlobalFilter={true}
                      isAddButton={false}
                      isCustomPageSize={true}
                      handleUserClick={handleOrderClicks}
                      isPagination={true}
                      SearchPlaceholder="search..."
                      buttonClass="btn btn-success btn-rounded waves-effect waves-light mb-2 me-2 addOrder-modal"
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

          <Modal isOpen={modal} toggle={toggle}>
            <ModalHeader toggle={toggle} tag="h4">
              {!!isEdit ? "Edit Order" : "Add Order"}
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
                      <Label>Order Id</Label>
                      <Input
                        name="orderId"
                        type="text"
                        placeholder="Insert Order Id"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.orderId || ""}
                        invalid={validation.touched.orderId && validation.errors.orderId ? true : false}
                      />
                      {validation.touched.orderId && validation.errors.orderId ? (
                        <FormFeedback type="invalid">{validation.errors.orderId}</FormFeedback>
                      ) : null}
                    </div>

                    <div className="mb-3">
                      <Label>Billing Name</Label>
                      <Input
                        name="billingName"
                        type="text"
                        placeholder="Insert Billing Name"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.billingName || ""}
                        invalid={validation.touched.billingName && validation.errors.billingName ? true : false}
                      />
                      {validation.touched.billingName && validation.errors.billingName ? (
                        <FormFeedback type="invalid">{validation.errors.billingName}</FormFeedback>
                      ) : null}
                    </div>

                    <div className="mb-3">
                      <Label>Order Date</Label>
                      <Flatpickr
                        className="form-control d-block"
                        name="orderDate"
                        placeholder="Select time"
                        options={{ dateFormat: "d M, Y" }}
                        onChange={(date) => validation.setFieldValue("orderDate", moment(date[0]).format("DD MMMM, YYYY"))}
                        value={validation.values.orderDate}
                      />
                      {validation.touched.orderDate && validation.errors.orderDate ? (
                        <FormFeedback type="invalid" className="d-block">{validation.errors.orderDate}</FormFeedback>
                      ) : null}
                    </div>

                    <div className="mb-3">
                      <Label>Total</Label>
                      <Input
                        name="total"
                        type="text"
                        placeholder="Insert Total Amount"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.total || ""}
                        invalid={validation.touched.total && validation.errors.total ? true : false}
                      />
                      {validation.touched.total && validation.errors.total ? (
                        <FormFeedback type="invalid">{validation.errors.total}</FormFeedback>
                      ) : null}
                    </div>

                    <div className="mb-3">
                      <Label>Order Type</Label>
                      <Input
                        name="orderType"
                        type="select"
                        className="form-select"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.orderType || "delivery"}
                      >
                        <option value="takeaway">Takeaway</option>
                        <option value="delivery">Delivery</option>
                        <option value="parking">Parking</option>
                      </Input>
                      {validation.touched.orderType && validation.errors.orderType ? (
                        <FormFeedback type="invalid" className="d-block">{validation.errors.orderType}</FormFeedback>
                      ) : null}
                    </div>

                    <div className="mb-3">
                      <Label>Order Status</Label>
                      <Input
                        name="status"
                        type="select"
                        className="form-select"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.status || "pending"}
                      >
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="shipped">Shipped</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </Input>
                      {validation.touched.status && validation.errors.status ? (
                        <FormFeedback type="invalid" className="d-block">{validation.errors.status}</FormFeedback>
                      ) : null}
                    </div>

                    <div className="mb-3">
                      <Label>Payment Status</Label>
                      <Input
                        name="paymentStatus"
                        type="select"
                        className="form-select"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.paymentStatus || ""}
                      >
                        <option>Paid</option>
                        <option>Chargeback</option>
                        <option>Refund</option>
                      </Input>
                      {validation.touched.paymentStatus && validation.errors.paymentStatus ? (
                        <FormFeedback type="invalid" className="d-block">{validation.errors.paymentStatus}</FormFeedback>
                      ) : null}
                    </div>

                    {/* <div className="mb-3">
                      <Label>Badge Class</Label>
                      <Input
                        name="badgeClass"
                        type="select"
                        className="form-select"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.badgeClass || ""}
                      >
                        <option>success</option>
                        <option>danger</option>
                        <option>warning</option>
                      </Input>
                      {validation.touched.badgeClass && validation.errors.badgeClass ? (
                        <FormFeedback type="invalid" className="d-block">{validation.errors.badgeClass}</FormFeedback>
                      ) : null}
                    </div> */}

                    <div className="mb-3">
                      <Label>Payment Method</Label>
                      <Input
                        name="paymentMethod"
                        type="select"
                        className="form-select"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.paymentMethod || ""}
                      >
                        <option>Mastercard</option>
                        <option>Visa</option>
                        <option>Paypal</option>
                        <option>COD</option>
                      </Input>
                      {validation.touched.paymentMethod && validation.errors.paymentMethod ? (
                        <FormFeedback type="invalid" className="d-block">{validation.errors.paymentMethod}</FormFeedback>
                      ) : null}
                    </div>
                  </Col>
                </Row>

                <Row>
                  <Col>
                    <div className="text-end">
                      <Button color="success" type="submit" className="save-user">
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

EcommerceOrder.propTypes = {
  preGlobalFilteredRows: PropTypes.any,
};

export default EcommerceOrder;