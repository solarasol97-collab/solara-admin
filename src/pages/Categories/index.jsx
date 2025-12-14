import React, { useState, useMemo, useEffect } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import {
  Button,
  Col,
  Row,
  Modal,
  ModalHeader,
  ModalBody,
  Form,
  Input,
  FormFeedback,
  Label,
  Card,
  CardBody,
  Badge,
} from "reactstrap";
import { useFormik } from "formik";
import * as Yup from "yup";
import TableContainer from "/src/components/Common/TableContainer";
import Breadcrumbs from "/src/components/Common/Breadcrumb";
import DeleteModal from "/src/components/Common/DeleteModal";
import Spinners from "/src/components/Common/Spinner";
import { ToastContainer } from "react-toastify";
import { get, post, put, del } from "../../helpers/api_helper";

const Categories = () => {
  document.title = "Categories | Solara Admin";

  const [modal, setModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [category, setCategory] = useState(null);
  const [categories, setCategories] = useState([]);
  const [deleteModal, setDeleteModal] = useState(false);
  const [isLoading, setLoading] = useState(true);

  // Availability options (match schema)
  const AVAILABILITY_OPTIONS = ["available", "unavailable"];
  const AVAILABILITY_COLOR = {
    available: "success",
    unavailable: "danger",
  };

  // 🔹 Fetch categories
  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await get("/api/categories");
      // ensure status exists with default 'available'
      const normalized = Array.isArray(res)
        ? res.map((c) => ({ ...c, status: (c.status || "available").toString() }))
        : [];
      setCategories(normalized);
    } catch (err) {
      console.error("Error fetching categories:", err);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Formik validation
  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: (category && category.name) || "",
      status: (category && category.status) || "available",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Please enter category name"),
      status: Yup.string().oneOf(AVAILABILITY_OPTIONS, "Invalid status").required(),
    }),
    onSubmit: async (values) => {
      try {
        if (isEdit && category && category.id) {
          await put(`/api/categories/${category.id}`, values);
        } else {
          await post("/api/categories", values);
        }
        await fetchCategories();
        toggle();
        validation.resetForm();
      } catch (error) {
        console.error("Save error:", error);
      }
    },
  });

  // 🔹 Modal toggle
  const toggle = (cat = null) => {
    setModal(!modal);
    if (!modal) {
      setCategory(cat);
      setIsEdit(!!cat);
    }
  };

  // 🔹 Delete
  const handleDeleteCategory = async () => {
    try {
      await del(`/api/categories/${category.id}`);
      setCategories(categories.filter((c) => c.id !== category.id));
    } catch (error) {
      console.error("Delete error:", error);
    } finally {
      setDeleteModal(false);
    }
  };

  // 🔹 Table columns
  const columns = useMemo(
    () => [
      {
        header: "ID",
        accessorKey: "id",
        enableSorting: true,
        enableColumnFilter: false,
      },
      {
        header: "Category Name",
        accessorKey: "name",
        enableSorting: true,
        enableColumnFilter: false,
      },
      {
        header: "Status",
        accessorKey: "status",
        enableSorting: true,
        enableColumnFilter: false,
        cell: (cellProps) => {
          const s = (cellProps.row.original.status || "available").toString().toLowerCase();
          const color = AVAILABILITY_COLOR[s] || "secondary";
          return (
            <Badge pill className={`font-size-12 badge-soft-${color} text-capitalize px-3 py-1`}>
              {s}
            </Badge>
          );
        },
      },
      {
        header: "Action",
        accessorKey: "action",
        enableColumnFilter: false,
        cell: (cellProps) => (
          <div className="d-flex gap-3">
            <Link
              to="#"
              className="text-success"
              onClick={() => toggle(cellProps.row.original)}
            >
              <i className="mdi mdi-pencil font-size-18" />
            </Link>
            <Link
              to="#"
              className="text-danger"
              onClick={() => {
                setCategory(cellProps.row.original);
                setDeleteModal(true);
              }}
            >
              <i className="mdi mdi-delete font-size-18" />
            </Link>
          </div>
        ),
      },
    ],
    [categories]
  );

  return (
    <React.Fragment>
      {/* Delete Confirmation */}
      <DeleteModal
        show={deleteModal}
        onDeleteClick={handleDeleteCategory}
        onCloseClick={() => setDeleteModal(false)}
      />

      <div className="page-content">
        <div className="container-fluid">
          <Breadcrumbs title="Categories" breadcrumbItem="List" />
          <Row>
            {isLoading ? (
              <Spinners setLoading={setLoading} />
            ) : (
              <Col xs="12">
                <Card>
                  <CardBody>
                    <TableContainer
                      columns={columns}
                      data={categories || []}
                      isGlobalFilter={true}
                      isAddButton={true}
                      isPagination={true}
                      isCustomPageSize={true}
                      handleUserClick={() => toggle(null)}
                      buttonClass="btn btn-success btn-rounded waves-effect waves-light mb-2 me-2"
                      buttonName="Add New Category"
                      paginationWrapper="dataTables_paginate paging_simple_numbers pagination-rounded"
                      tableClass="align-middle table-nowrap dt-responsive nowrap w-100 dataTable no-footer dtr-inline"
                      theadClass="table-light"
                      pagination="pagination"
                      SearchPlaceholder="Search category..."
                    />
                  </CardBody>
                </Card>
              </Col>
            )}
          </Row>

          {/* Add/Edit Modal */}
          <Modal isOpen={modal} toggle={toggle}>
            <ModalHeader toggle={toggle} tag="h4">
              {isEdit ? "Edit Category" : "Add Category"}
            </ModalHeader>
            <ModalBody>
              <Form
                onSubmit={(e) => {
                  e.preventDefault();
                  validation.handleSubmit();
                  return false;
                }}
              >
                <div className="mb-3">
                  <Label>Category Name</Label>
                  <Input
                    name="name"
                    type="text"
                    placeholder="e.g. Bakery"
                    onChange={validation.handleChange}
                    onBlur={validation.handleBlur}
                    value={validation.values.name || ""}
                    invalid={validation.touched.name && validation.errors.name ? true : false}
                  />
                  {validation.touched.name && validation.errors.name ? (
                    <FormFeedback type="invalid">{validation.errors.name}</FormFeedback>
                  ) : null}
                </div>

                <div className="mb-3">
                  <Label>Status</Label>
                  <Input
                    name="status"
                    type="select"
                    className="form-select"
                    onChange={validation.handleChange}
                    onBlur={validation.handleBlur}
                    value={validation.values.status || "available"}
                  >
                    <option value="available">Available</option>
                    <option value="unavailable">Unavailable</option>
                  </Input>
                  {validation.touched.status && validation.errors.status ? (
                    <FormFeedback type="invalid" className="d-block">
                      {validation.errors.status}
                    </FormFeedback>
                  ) : null}
                </div>

                <div className="text-end">
                  <Button color="success" type="submit">
                    Save
                  </Button>
                </div>
              </Form>
            </ModalBody>
          </Modal>
        </div>
      </div>
      <ToastContainer />
    </React.Fragment>
  );
};

Categories.propTypes = {
  preGlobalFilteredRows: PropTypes.any,
};

export default Categories;
