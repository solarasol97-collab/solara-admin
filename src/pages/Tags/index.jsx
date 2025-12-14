
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import * as Yup from "yup";
import { useFormik } from "formik";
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
} from "reactstrap";

import TableContainer from "/src/components/Common/TableContainer";
import Breadcrumbs from "/src/components/Common/Breadcrumb";
import DeleteModal from "/src/components/Common/DeleteModal";
import Spinners from "/src/components/Common/Spinner";

import { get, post, put, del } from "../../helpers/api_helper";

const Tags = () => {
  document.title = "Tags | Solara Admin";

  const [modal, setModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [tag, setTag] = useState(null);
  const [tags, setTags] = useState([]);
  const [deleteModal, setDeleteModal] = useState(false);
  const [isLoading, setLoading] = useState(false);

  // Fetch tags
  const fetchTags = async () => {
    setLoading(true);
    try {
      const res = await get("/api/tags");
      setTags(res || []);
    } catch (err) {
      console.error("Error fetching tags:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTags();
  }, []);

  // Formik for add/edit tag
  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: tag?.name || "",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Please enter tag name"),
    }),
    onSubmit: async (values) => {
      try {
        if (isEdit && tag?.id) {
          await put(`/api/tags/${tag.id}`, values);
        } else {
          await post("/api/tags", values);
        }
        fetchTags();
        toggle();
      } catch (error) {
        console.error("Error saving tag:", error);
      }
    },
  });

  const toggle = () => {
    setModal(!modal);
    if (!modal) {
      setTag(null);
      setIsEdit(false);
      validation.resetForm();
    }
  };

  const handleEdit = (row) => {
    setTag(row);
    setIsEdit(true);
    setModal(true);
  };

  const handleDelete = async () => {
    try {
      await del(`/api/tags/${tag.id}`);
      fetchTags();
    } catch (error) {
      console.error("Error deleting tag:", error);
    }
    setDeleteModal(false);
  };

  // Table columns
  const columns = useMemo(
    () => [
      {
        header: "ID",
        accessorKey: "id",
        enableSorting: true,
        enableColumnFilter: false,
      },
      {
        header: "Name",
        accessorKey: "name",
        enableSorting: true,
        enableColumnFilter: false,
      },
      {
        header: "Action",
        cell: (cellProps) => {
          const row = cellProps.row.original;
          return (
            <div className="d-flex gap-3">
              <Link to="#" className="text-success" onClick={() => handleEdit(row)}>
                <i className="mdi mdi-pencil font-size-18" />
              </Link>
              <Link
                to="#"
                className="text-danger"
                onClick={() => {
                  setTag(row);
                  setDeleteModal(true);
                }}
              >
                <i className="mdi mdi-delete font-size-18" />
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
        onDeleteClick={handleDelete}
        onCloseClick={() => setDeleteModal(false)}
      />

      <div className="page-content">
        <div className="container-fluid">
          <Breadcrumbs title="Tags" breadcrumbItem="List" />
          <Row>
            {isLoading ? (
              <Spinners setLoading={setLoading} />
            ) : (
              <Col xs="12">
                <Card>
                  <CardBody>
                    <TableContainer
                      columns={columns}
                      data={tags || []}
                      isGlobalFilter={true}
                      isAddButton={true}
                      isCustomPageSize={true}
                      handleUserClick={toggle}
                      isPagination={true}
                      SearchPlaceholder="search..."
                      buttonClass="btn btn-success btn-rounded waves-effect waves-light mb-2 me-2"
                      buttonName="Add Tag"
                      tableClass="align-middle table-nowrap dt-responsive nowrap w-100"
                      theadClass="table-light"
                      pagination="pagination"
                      paginationWrapper="dataTables_paginate paging_simple_numbers pagination-rounded"
                    />
                  </CardBody>
                </Card>
              </Col>
            )}
          </Row>

          {/* Add/Edit Modal */}
          <Modal isOpen={modal} toggle={toggle}>
            <ModalHeader toggle={toggle} tag="h4">
              {isEdit ? "Edit Tag" : "Add Tag"}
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
                      <Label>Name</Label>
                      <Input
                        name="name"
                        type="text"
                        placeholder="Enter tag name"
                        onChange={validation.handleChange}
                        onBlur={validation.handleBlur}
                        value={validation.values.name || ""}
                        invalid={validation.touched.name && !!validation.errors.name}
                      />
                      {validation.touched.name && validation.errors.name ? (
                        <FormFeedback type="invalid">{validation.errors.name}</FormFeedback>
                      ) : null}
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
    </React.Fragment>
  );
};

export default Tags;

