// import React, { useEffect, useMemo, useState } from "react";
// import PropTypes from "prop-types";
// import { Link } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import TableContainer from "/src/components/Common/TableContainer";
// import * as Yup from "yup";
// import { useFormik } from "formik";
// import Spinners from "/src/components/Common/Spinner";
// import Breadcrumbs from "/src/components/Common/Breadcrumb";
// import DeleteModal from "/src/components/Common/DeleteModal";
// import {
//   Button,
//   Col,
//   Row,
//   Modal,
//   ModalHeader,
//   ModalBody,
//   Form,
//   Input,
//   FormFeedback,
//   Label,
//   Card,
//   CardBody,
//   Badge,
// } from "reactstrap";

// import { get, put, del, post } from "../../helpers/api_helper";
// import moment from "moment";
// import Select from "react-select";


// const Products = () => {
//   document.title = "Products | Solara Admin";

//   const [modal, setModal] = useState(false);
//   const [detailsModal, setDetailsModal] = useState(false);
//   const [isEdit, setIsEdit] = useState(false);
//   const [product, setProduct] = useState(null);

//   const [products, setProducts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [tags, setTags] = useState([]);

//   const [isLoading, setLoading] = useState(true);
//   const [deleteModal, setDeleteModal] = useState(false);

//   const [detailsProduct, setDetailsProduct] = useState(null);

//   // 🔗 Related Products Modal State
//   const [relatedModal, setRelatedModal] = useState(false);
//   const [relatedProduct, setRelatedProduct] = useState(null);
//   const [relatedOptions, setRelatedOptions] = useState([]);
//   const [selectedRelated, setSelectedRelated] = useState([]);

// const [viewRelatedModal, setViewRelatedModal] = useState(false);
// const [selectedProduct, setSelectedProduct] = useState(null);

// const toggleRelatedModal = (product = null) => {
//   setSelectedProduct(product);
//   setViewRelatedModal(!viewRelatedModal);
// };

//   useEffect(() => {
//     loadAll();
//   }, []);

//   async function loadAll() {
//     setLoading(true);
//     try {
//       const [prodRes, catRes, tagRes] = await Promise.all([
//         get("/api/products"),
//         get("/api/categories"),
//         get("/api/tags"),
//       ]);

//       const normalize = (r, key) => {
//         if (!r) return [];
//         if (Array.isArray(r)) return r;
//         if (r[key]) return r[key];
//         if (r.data && Array.isArray(r.data)) return r.data;
//         return [];
//       };

//       setProducts(normalize(prodRes));
//       setCategories(normalize(catRes, "categories"));
//       setTags(normalize(tagRes, "tags"));
//     } catch (err) {
//       console.error("Error loading products/categories/tags:", err);
//     } finally {
//       setLoading(false);
//     }
//   }

//   const handleRemoveRelated = async (productId, relatedId) => {
//   try {
//     const response = await del(`/api/products/${productId}/related?relatedId=${relatedId}`);

//     const data = await response;
//     if (data.relatedProducts) {
//       setSelectedProduct((prev) => ({
//         ...prev,
//         relatedProducts: data.relatedProducts,
//       }));
//     } else {
//       alert(data.message || "Failed to remove related product");
//     }
//   } catch (err) {
//     console.error(err);
//     alert("Something went wrong!");
//   }
// };

//   // ---------- Related Products ----------
//   const openRelated = async (p) => {
//     setRelatedProduct(p);
//     try {
//       const res = await get("/api/products");
//       const all = Array.isArray(res) ? res : res.products || [];
//       const opts = all.filter((x) => x.id !== p.id);
//       setRelatedOptions(opts);
//       setSelectedRelated(p.relatedProducts?.map((rp) => rp.id) || []);
//       setRelatedModal(true);
//     } catch (err) {
//       console.error("Failed to load related products:", err);
//     }
//   };

//   const saveRelated = async () => {
//     try {
//       await post(`/api/products/${relatedProduct.id}/related`, {
//         relatedIds: selectedRelated,
//       });
//       setRelatedModal(false);
//       await loadAll();
//     } catch (err) {
//       console.error("Failed to save related:", err);
//       window.alert("Failed to save related products");
//     }
//   };

//   // ---------- Formik (create / edit product) ----------
//   const [selectedFiles, setSelectedFiles] = useState(null);
//   const onFilesChange = (e) => {
//     const files = e.target.files;
//     if (!files) {
//       setSelectedFiles(null);
//       return;
//     }
//     const arr = Array.from(files).slice(0, 4);
//     setSelectedFiles(arr);
//   };

//   const validation = useFormik({
//     enableReinitialize: true,
//     initialValues: {
//       name: product?.name || "",
//       description: product?.description || "",
//       price: product?.price != null ? product.price : "",
//       categoryId: product?.categoryId || product?.category?.id || "",
//       tags: product?.tags ? product.tags.map((t) => t.id) : [],
//     },
//     validationSchema: Yup.object({
//       name: Yup.string().required("Please enter product name"),
//       description: Yup.string().required("Please enter product description"),
//       price: Yup.number().typeError("Price must be a number").required("Please enter price"),
//       categoryId: Yup.number().typeError("Select a category").required("Please select category"),
//     }),
//     onSubmit: async (values) => {
//       try {
//         const formData = new FormData();
//         formData.append("name", values.name);
//         formData.append("description", values.description);
//         formData.append("price", values.price);
//         formData.append("categoryId", values.categoryId);
//         formData.append("tagIds", JSON.stringify(values.tags || []));

//         if (selectedFiles && selectedFiles.length > 0) {
//           for (let i = 0; i < selectedFiles.length; i++) {
//             formData.append("image", selectedFiles[i]);
//           }
//         }

//         if (isEdit && product?.id) {
//           await put(`/api/products/${product.id}`, formData, {
//             headers: { "Content-Type": "multipart/form-data" },
//           });
//         } else {
//           await post("/api/products", formData, {
//             headers: { "Content-Type": "multipart/form-data" },
//           });
//         }

//         await loadAll();
//         setModal(false);
//       } catch (err) {
//         console.error("Save product error:", err);
//         window.alert(err.message || "Failed to save product");
//       } finally {
//         setSelectedFiles(null);
//       }
//     },
//   });

//   // ---------- Modal controls ----------
//   const openCreate = () => {
//     setProduct(null);
//     setIsEdit(false);
//     setSelectedFiles(null);
//     validation.resetForm();
//     setModal(true);
//   };

//   const openEdit = (p) => {
//     setProduct(p);
//     setIsEdit(true);
//     setSelectedFiles(null);
//     setModal(true);
//   };

//   const openDetails = (p) => {
//     setDetailsProduct(p);
//     setDetailsModal(true);
//   };

//   const closeModal = () => {
//     setModal(false);
//     setProduct(null);
//     setIsEdit(false);
//     setSelectedFiles(null);
//     validation.resetForm();
//   };

//   // ---------- Delete ----------
//   const confirmDelete = (p) => {
//     setProduct(p);
//     setDeleteModal(true);
//   };

//   const handleDelete = async () => {
//     try {
//       if (!product || !product.id) return;
//       await del(`/api/products/${product.id}`);
//       setProducts((prev) => prev.filter((x) => x.id !== product.id));
//     } catch (err) {
//       console.error("Delete failed:", err);
//       window.alert("Failed to delete product");
//     } finally {
//       setDeleteModal(false);
//       setProduct(null);
//     }
//   };

//   // ---------- Table columns ----------
//   const columns = useMemo(
//     () => [
//       { header: "ID", accessorKey: "id" ,
//         enableColumnFilter: false,
//         enableSorting: true,
//       },
//       { header: "Name", accessorKey: "name" ,

//         enableColumnFilter: false,
//         enableSorting: true,
//       },
//       {
//         header: "Description",
//         accessorKey: "description",
//         enableColumnFilter: false,
//         enableSorting: true,
//         cell: (cellProps) => {
//           const d = cellProps.row.original.description || "";
//           return d.length > 80 ? d.substring(0, 80) + "..." : d;
//         },
//       },
//       {
//         header: "Category",
//         accessorKey: "category",
//         enableColumnFilter: false,
//         enableSorting: true,
//         cell: (cellProps) => cellProps.row.original.category?.name || "-",
//       },
//       {
//         header: "Tags",
//         accessorKey: "tags",
//         enableColumnFilter: false,
//         enableSorting: true,
//         cell: (cellProps) =>
//           (cellProps.row.original.tags || []).map((t) => (
//             <Badge key={t.id} className="me-1" color="info" pill>
//               {t.name}
//             </Badge>
//           )),
//       },
//       {
//         header: "Price",
//         accessorKey: "price",
//         enableColumnFilter: false,
//         enableSorting: true,
//         cell: (cellProps) => (
//           <Badge className="font-size-12 badge-soft-info">
//             ${Number(cellProps.row.original.price).toFixed(2)}
//           </Badge>
//         ),
//       },
//       {
//         header: "Created",
//         accessorKey: "createdAt",
//         enableColumnFilter: false,
//         enableSorting: true,
//         cell: (cell) => moment(cell.getValue()).format("DD MMM YYYY"),
//       },
//       {
//         header: "Related Products",
//         enableColumnFilter: false,
//         enableSorting: false,
//         cell: (cellProps) => {
//           return (
//             <Button
//               type="button"
//               color="info"
//               className="btn-sm btn-rounded"
//               onClick={() => toggleRelatedModal(cellProps.row.original)}
//             >
//               View Related
//             </Button>
//           );
//         },
//       },
//       {
//         header: "Action",
//         accessorKey: "action",
//         enableColumnFilter: false,
//         enableSorting: true,
//         cell: (cellProps) => {
//           const row = cellProps.row.original;
//           return (
//             <div className="d-flex gap-3">
//               <Link to="#" className="text-primary" onClick={() => openDetails(row)}>
//                 <i className="mdi mdi-eye font-size-18" />
//               </Link>
//               <Link to="#" className="text-success" onClick={() => openEdit(row)}>
//                 <i className="mdi mdi-pencil font-size-18" />
//               </Link>
//               <Link to="#" className="text-warning" onClick={() => openRelated(row)}>
//                 <i className="mdi mdi-link font-size-18" />
//               </Link>
//               <Link to="#" className="text-danger" onClick={() => confirmDelete(row)}>
//                 <i className="mdi mdi-delete font-size-18" />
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
//         onDeleteClick={handleDelete}
//         onCloseClick={() => setDeleteModal(false)}
//       />
//         <Modal isOpen={viewRelatedModal} toggle={() => toggleRelatedModal()}>
//           <ModalHeader toggle={() => toggleRelatedModal()}>
//             Related Products for {selectedProduct?.name}
//           </ModalHeader>
//             <ModalBody>
//             {selectedProduct?.relatedProducts?.length > 0 ? (
//               <ul>
//                 {selectedProduct.relatedProducts.map((rp) => (
//                   <li key={rp.id} className="d-flex justify-content-between align-items-center mb-2">
//                     <span>
//                       <strong>{rp.name}</strong> – ${rp.price}
//                     </span>
//                     <Button
//                       type="button"
//                       color="danger"
//                       size="sm"
//                       onClick={() => handleRemoveRelated(selectedProduct.id, rp.id)}
//                     >
//                       Delete
//                     </Button>
//                   </li>
//                 ))}
//               </ul>
//             ) : (
//               <p>No related products found.</p>
//             )}
//           </ModalBody>
//           {/* <ModalBody>
//             {selectedProduct?.relatedProducts?.length > 0 ? (
//               <ul>
//                 {selectedProduct.relatedProducts.map((rp) => (
//                   <li key={rp.id}>
//                     <strong>{rp.name}</strong> – ${rp.price}
//                   </li>
//                 ))}
//               </ul>
//             ) : (
//               <p>No related products found.</p>
//             )}
//           </ModalBody> */}
//         </Modal>

//       {/* Details Modal */}
//       <Modal isOpen={detailsModal} toggle={() => setDetailsModal(!detailsModal)} size="lg">
//         <ModalHeader toggle={() => setDetailsModal(false)}>Product Details</ModalHeader>
//         <ModalBody>
//           {detailsProduct ? (
//             <>
//               <h5>{detailsProduct.name}</h5>
//               <p>{detailsProduct.description}</p>
//               <p>
//                 <strong>Category:</strong> {detailsProduct.category?.name || "-"}
//               </p>
//               <p>
//                 <strong>Tags:</strong>{" "}
//                 {(detailsProduct.tags || []).map((t) => t.name).join(", ") || "-"}
//               </p>
//               <p>
//                 <strong>Price:</strong> ${Number(detailsProduct.price).toFixed(2)}
//               </p>
//               <div className="mt-3">
//                 <strong>Images</strong>
//                 <div className="d-flex flex-wrap gap-2 mt-2">
//                   {(detailsProduct.images || []).length > 0 ? (
//                     detailsProduct.images.map((img) => (
//                       <img
//                         key={img.id}
//                         src={img.url}
//                         alt="product"
//                         style={{
//                           width: 100,
//                           height: 100,
//                           objectFit: "cover",
//                           borderRadius: 6,
//                         }}
//                       />
//                     ))
//                   ) : (
//                     <div>No images</div>
//                   )}
//                 </div>
//               </div>
//             </>
//           ) : (
//             <div>No product selected</div>
//           )}
//         </ModalBody>
//       </Modal>

//       {/* Related Products Modal */}
//       <Modal isOpen={relatedModal} toggle={() => setRelatedModal(false)}>
//         <ModalHeader toggle={() => setRelatedModal(false)}>
//           Related Products – {relatedProduct?.name}
//         </ModalHeader>
//         <ModalBody>
//           <Form>
//             <div className="mb-3">
//               <Label>Select Related Products</Label>
//               <Select
//                 isMulti
//                 options={relatedOptions.map((opt) => ({
//                   value: opt.id,
//                   label: opt.name,
//                 }))}
//                 value={selectedRelated.map((id) => {
//                   const found = relatedOptions.find((o) => o.id === id);
//                   return { value: id, label: found?.name || id };
//                 })}
//                 onChange={(selected) => setSelectedRelated(selected.map((s) => s.value))}
//                 className="basic-multi-select"
//                 classNamePrefix="select"
//                 styles={{
//                   control: (base) => ({
//                     ...base,
//                     borderColor: "#dee2e6",
//                     borderRadius: "6px",
//                     minHeight: "38px",
//                     boxShadow: "none",
//                     "&:hover": { borderColor: "#adb5bd" },
//                   }),
//                   menu: (base) => ({
//                     ...base,
//                     zIndex: 9999, // keeps it above modal
//                   }),
//                   option: (base, { isSelected }) => ({
//                     ...base,
//                     backgroundColor: isSelected ? "#0d6efd" : "white",
//                     color: isSelected ? "white" : "#212529",
//                     "&:hover": {
//                       backgroundColor: "#e9ecef",
//                       color: "#212529",
//                     },
//                   }),
//                   multiValue: (base) => ({
//                     ...base,
//                     backgroundColor: "#e9ecef",
//                     borderRadius: "4px",
//                     padding: "2px 4px",
//                   }),
//                   multiValueLabel: (base) => ({
//                     ...base,
//                     color: "#495057",
//                     fontSize: "0.9rem",
//                   }),
//                   multiValueRemove: (base) => ({
//                     ...base,
//                     color: "#495057",
//                     "&:hover": {
//                       backgroundColor: "#dc3545",
//                       color: "white",
//                     },
//                   }),
//                 }}
//               />

//               {/* <Select
//                   isMulti
//                   options={relatedOptions.map((opt) => ({
//                     value: opt.id,
//                     label: opt.name,
//                   }))}
//                   value={selectedRelated.map((id) => {
//                     const found = relatedOptions.find((o) => o.id === id);
//                     return { value: id, label: found?.name || id };
//                   })}
//                   onChange={(selected) => setSelectedRelated(selected.map((s) => s.value))}
//                   className="basic-multi-select"
//                   classNamePrefix="select"
//                 /> */}
//             </div>
//             <div className="text-end">
//               <Button color="success" type="button" onClick={saveRelated}>
//                 Save
//               </Button>
//             </div>
//           </Form>
//         </ModalBody>
//       </Modal>

//       <div className="page-content">
//         <div className="container-fluid">
//           <Breadcrumbs title="Products" breadcrumbItem="List" />
//           <Row>
//             {isLoading ? (
//               <Spinners setLoading={setLoading} />
//             ) : (
//               <Col xs="12">
//                 <Card>
//                   <CardBody>
//                     <TableContainer
//                       columns={columns}
//                       data={products || []}
//                       isGlobalFilter={true}
//                       isAddButton={true}
//                       isCustomPageSize={true}
//                       handleUserClick={openCreate}
//                       isPagination={true}
//                       SearchPlaceholder="Search product..."
//                       buttonClass="btn btn-success btn-rounded waves-effect waves-light mb-2 me-2"
//                       buttonName="Add New Product"
//                       tableClass="align-middle table-nowrap dt-responsive nowrap w-100 dataTable no-footer dtr-inline"
//                       theadClass="table-light"
//                       pagination="pagination"
//                       paginationWrapper="dataTables_paginate paging_simple_numbers pagination-rounded"
//                     />
//                   </CardBody>
//                 </Card>
//               </Col>
//             )}
//           </Row>

//           {/* Create/Edit Product Modal */}
//           <Modal isOpen={modal} toggle={closeModal} size="lg">
//             <ModalHeader toggle={closeModal}>
//               {isEdit ? "Edit Product" : "Add Product"}
//             </ModalHeader>
//             <ModalBody>
//               <Form
//                 onSubmit={(e) => {
//                   e.preventDefault();
//                   validation.handleSubmit();
//                 }}
//               >
//                 <div className="mb-3">
//                   <Label>Product Name</Label>
//                   <Input
//                     name="name"
//                     type="text"
//                     placeholder="Enter product name"
//                     onChange={validation.handleChange}
//                     onBlur={validation.handleBlur}
//                     value={validation.values.name || ""}
//                     invalid={validation.touched.name && !!validation.errors.name}
//                   />
//                   {validation.touched.name && validation.errors.name ? (
//                     <FormFeedback>{validation.errors.name}</FormFeedback>
//                   ) : null}
//                 </div>

//                 <div className="mb-3">
//                   <Label>Description</Label>
//                   <Input
//                     name="description"
//                     type="textarea"
//                     rows="3"
//                     placeholder="Enter description"
//                     onChange={validation.handleChange}
//                     onBlur={validation.handleBlur}
//                     value={validation.values.description || ""}
//                     invalid={validation.touched.description && !!validation.errors.description}
//                   />
//                   {validation.touched.description && validation.errors.description ? (
//                     <FormFeedback>{validation.errors.description}</FormFeedback>
//                   ) : null}
//                 </div>

//                 <div className="mb-3">
//                   <Label>Price</Label>
//                   <Input
//                     name="price"
//                     type="number"
//                     step="0.01"
//                     placeholder="Enter price"
//                     onChange={validation.handleChange}
//                     onBlur={validation.handleBlur}
//                     value={validation.values.price || ""}
//                     invalid={validation.touched.price && !!validation.errors.price}
//                   />
//                   {validation.touched.price && validation.errors.price ? (
//                     <FormFeedback>{validation.errors.price}</FormFeedback>
//                   ) : null}
//                 </div>

//                 <div className="mb-3">
//                   <Label>Category</Label>
//                   <Input
//                     name="categoryId"
//                     type="select"
//                     onChange={validation.handleChange}
//                     onBlur={validation.handleBlur}
//                     value={validation.values.categoryId || ""}
//                     invalid={validation.touched.categoryId && !!validation.errors.categoryId}
//                   >
//                     <option value="">Select Category</option>
//                     {categories.map((c) => (
//                       <option key={c.id} value={c.id}>
//                         {c.name}
//                       </option>
//                     ))}
//                   </Input>
//                   {validation.touched.categoryId && validation.errors.categoryId ? (
//                     <FormFeedback>{validation.errors.categoryId}</FormFeedback>
//                   ) : null}
//                 </div>

//                 <div className="mb-3">
//                   <Label>Tags (multi-select)</Label>
//                   <Input
//                     name="tags"
//                     type="select"
//                     multiple
//                     className="form-select"
//                     onChange={(e) => {
//                       const values = Array.from(e.target.selectedOptions, (opt) =>
//                         parseInt(opt.value)
//                       );
//                       validation.setFieldValue("tags", values);
//                     }}
//                     value={validation.values.tags || []}
//                   >
//                     {tags.map((t) => (
//                       <option key={t.id} value={t.id}>
//                         {t.name}
//                       </option>
//                     ))}
//                   </Input>
//                 </div>

//                 {!isEdit && (
//                   <div className="mb-3">
//                     <Label>Images (optional, up to 4)</Label>
//                     <Input type="file" multiple accept="image/*" onChange={onFilesChange} />
//                     {selectedFiles && selectedFiles.length > 0 && (
//                       <div className="mt-2 d-flex gap-2">
//                         {selectedFiles.map((f, idx) => (
//                           <div key={idx} style={{ fontSize: 12 }}>
//                             {f.name}
//                           </div>
//                         ))}
//                       </div>
//                     )}
//                   </div>
//                 )}

//                 <div className="text-end">
//                   <Button color="success" type="submit">
//                     Save
//                   </Button>
//                 </div>
//               </Form>
//             </ModalBody>
//           </Modal>
//         </div>
//       </div>
//     </React.Fragment>
//   );
// };

// Products.propTypes = {
//   preGlobalFilteredRows: PropTypes.any,
// };

// export default Products;

import React, { useEffect, useMemo, useState } from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import TableContainer from "/src/components/Common/TableContainer";
import * as Yup from "yup";
import { useFormik } from "formik";
import Spinners from "/src/components/Common/Spinner";
import Breadcrumbs from "/src/components/Common/Breadcrumb";
import DeleteModal from "/src/components/Common/DeleteModal";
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
  FormGroup,
} from "reactstrap";

import { get, put, del, post } from "../../helpers/api_helper";
import moment from "moment";
import Select from "react-select";

const Products = () => {
  document.title = "Products | Solara Admin";

  const [modal, setModal] = useState(false);
  const [detailsModal, setDetailsModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [product, setProduct] = useState(null);

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]);

  const [isLoading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState(false);

  const [detailsProduct, setDetailsProduct] = useState(null);

  // Related products state
  const [relatedModal, setRelatedModal] = useState(false);
  const [relatedProduct, setRelatedProduct] = useState(null);
  const [relatedOptions, setRelatedOptions] = useState([]);
  const [selectedRelated, setSelectedRelated] = useState([]);

  const [viewRelatedModal, setViewRelatedModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [selectedFiles, setSelectedFiles] = useState(null);

  // Availability (matches Prisma enum AvailabilityStatus)
  const AVAILABILITY_OPTIONS = ["available", "unavailable"];
  const AVAILABILITY_COLOR = {
    available: "success",
    unavailable: "danger",
  };

  // Toggle related view modal
  const toggleRelatedModal = (product = null) => {
    setSelectedProduct(product);
    setViewRelatedModal(!viewRelatedModal);
  };

  useEffect(() => {
    loadAll();
  }, []);

  async function loadAll() {
    setLoading(true);
    try {
      const [prodRes, catRes, tagRes] = await Promise.all([
        get("/api/products"),
        get("/api/categories"),
        get("/api/tags"),
      ]);

      const normalize = (r, key) => {
        if (!r) return [];
        if (Array.isArray(r)) return r;
        if (r[key]) return r[key];
        if (r.data && Array.isArray(r.data)) return r.data;
        return [];
      };

      const prods = normalize(prodRes).map((p) => ({
        ...p,
        status: (p.status || "available").toString(),
      }));

      setProducts(prods);
      setCategories(normalize(catRes, "categories"));
      setTags(normalize(tagRes, "tags"));
    } catch (err) {
      console.error("Error loading products/categories/tags:", err);
    } finally {
      setLoading(false);
    }
  }

  const handleRemoveRelated = async (productId, relatedId) => {
    try {
      await del(`/api/products/${productId}/related?relatedId=${relatedId}`);
      // reload single product related list or reload all
      await loadAll();
      if (selectedProduct && selectedProduct.id === productId) {
        const refreshed = (await get(`/api/products/${productId}`)) || {};
        setSelectedProduct((prev) => ({ ...prev, relatedProducts: refreshed.relatedProducts || [] }));
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong!");
    }
  };

  const openRelated = async (p) => {
    setRelatedProduct(p);
    try {
      const res = await get("/api/products");
      const all = Array.isArray(res) ? res : res.products || [];
      const opts = all.filter((x) => x.id !== p.id);
      setRelatedOptions(opts);
      setSelectedRelated(p.relatedProducts?.map((rp) => rp.id) || []);
      setRelatedModal(true);
    } catch (err) {
      console.error("Failed to load related products:", err);
    }
  };

  const saveRelated = async () => {
    try {
      await post(`/api/products/${relatedProduct.id}/related`, {
        relatedIds: selectedRelated,
      });
      setRelatedModal(false);
      await loadAll();
    } catch (err) {
      console.error("Failed to save related:", err);
      window.alert("Failed to save related products");
    }
  };

  const onFilesChange = (e) => {
    const files = e.target.files;
    if (!files) {
      setSelectedFiles(null);
      return;
    }
    const arr = Array.from(files).slice(0, 4);
    setSelectedFiles(arr);
  };

  const validation = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: product?.name || "",
      description: product?.description || "",
      price: product?.price != null ? product.price : "",
      categoryId: product?.categoryId || product?.category?.id || "",
      tags: product?.tags ? product.tags.map((t) => t.id) : [],
      status: (product && product.status) || "available",
    },
    validationSchema: Yup.object({
      name: Yup.string().required("Please enter product name"),
      description: Yup.string().required("Please enter product description"),
      price: Yup.number().typeError("Price must be a number").required("Please enter price"),
      categoryId: Yup.number().typeError("Select a category").required("Please select category"),
      status: Yup.string().oneOf(AVAILABILITY_OPTIONS, "Invalid status").required(),
    }),
    onSubmit: async (values) => {
      try {
        const formData = new FormData();
        formData.append("name", values.name);
        formData.append("description", values.description);
        formData.append("price", values.price);
        formData.append("categoryId", values.categoryId);
        formData.append("tagIds", JSON.stringify(values.tags || []));
        formData.append("status", values.status || "available");

        if (selectedFiles && selectedFiles.length > 0) {
          for (let i = 0; i < selectedFiles.length; i++) {
            formData.append("image", selectedFiles[i]);
          }
        }

        if (isEdit && product?.id) {
          await put(`/api/products/${product.id}`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
        } else {
          await post("/api/products", formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
        }

        await loadAll();
        setModal(false);
      } catch (err) {
        console.error("Save product error:", err);
        window.alert(err.message || "Failed to save product");
      } finally {
        setSelectedFiles(null);
        validation.resetForm();
      }
    },
  });

  const openCreate = () => {
    setProduct(null);
    setIsEdit(false);
    setSelectedFiles(null);
    validation.resetForm();
    setModal(true);
  };

  const openEdit = (p) => {
    setProduct(p);
    setIsEdit(true);
    setSelectedFiles(null);
    setModal(true);
  };

  const openDetails = (p) => {
    setDetailsProduct(p);
    setDetailsModal(true);
  };

  const closeModal = () => {
    setModal(false);
    setProduct(null);
    setIsEdit(false);
    setSelectedFiles(null);
    validation.resetForm();
  };

  const confirmDelete = (p) => {
    setProduct(p);
    setDeleteModal(true);
  };

  const handleDelete = async () => {
    try {
      if (!product || !product.id) return;
      await del(`/api/products/${product.id}`);
      setProducts((prev) => prev.filter((x) => x.id !== product.id));
    } catch (err) {
      console.error("Delete failed:", err);
      window.alert("Failed to delete product");
    } finally {
      setDeleteModal(false);
      setProduct(null);
    }
  };

  const columns = useMemo(
    () => [
      { header: "ID", accessorKey: "id", enableColumnFilter: false, enableSorting: true },
      { header: "Name", accessorKey: "name", enableColumnFilter: false, enableSorting: true },
      {
        header: "Description",
        accessorKey: "description",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cellProps) => {
          const d = cellProps.row.original.description || "";
          return d.length > 80 ? d.substring(0, 80) + "..." : d;
        },
      },
      {
        header: "Category",
        accessorKey: "category",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cellProps) => cellProps.row.original.category?.name || "-",
      },
      {
        header: "Tags",
        accessorKey: "tags",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cellProps) =>
          (cellProps.row.original.tags || []).map((t) => (
            <Badge key={t.id} className="me-1" color="info" pill>
              {t.name}
            </Badge>
          )),
      },
      {
        header: "Status",
        accessorKey: "status",
        enableColumnFilter: false,
        enableSorting: true,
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
        header: "Price",
        accessorKey: "price",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cellProps) => (
          <Badge className="font-size-12 badge-soft-info">${Number(cellProps.row.original.price).toFixed(2)}</Badge>
        ),
      },
      {
        header: "Created",
        accessorKey: "createdAt",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cell) => moment(cell.getValue()).format("DD MMM YYYY"),
      },
      {
        header: "Related Products",
        enableColumnFilter: false,
        enableSorting: false,
        cell: (cellProps) => {
          return (
            <Button
              type="button"
              color="info"
              className="btn-sm btn-rounded"
              onClick={() => toggleRelatedModal(cellProps.row.original)}
            >
              View Related
            </Button>
          );
        },
      },
      {
        header: "Action",
        accessorKey: "action",
        enableColumnFilter: false,
        enableSorting: true,
        cell: (cellProps) => {
          const row = cellProps.row.original;
          return (
            <div className="d-flex gap-3">
              <Link to="#" className="text-primary" onClick={() => openDetails(row)}>
                <i className="mdi mdi-eye font-size-18" />
              </Link>
              <Link to="#" className="text-success" onClick={() => openEdit(row)}>
                <i className="mdi mdi-pencil font-size-18" />
              </Link>
              <Link to="#" className="text-warning" onClick={() => openRelated(row)}>
                <i className="mdi mdi-link font-size-18" />
              </Link>
              <Link to="#" className="text-danger" onClick={() => confirmDelete(row)}>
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
      <DeleteModal show={deleteModal} onDeleteClick={handleDelete} onCloseClick={() => setDeleteModal(false)} />

      <Modal isOpen={viewRelatedModal} toggle={() => toggleRelatedModal()}>
        <ModalHeader toggle={() => toggleRelatedModal()}>Related Products for {selectedProduct?.name}</ModalHeader>
        <ModalBody>
          {selectedProduct?.relatedProducts?.length > 0 ? (
            <ul>
              {selectedProduct.relatedProducts.map((rp) => (
                <li key={rp.id} className="d-flex justify-content-between align-items-center mb-2">
                  <span>
                    <strong>{rp.name}</strong> – ${rp.price}
                  </span>
                  <Button type="button" color="danger" size="sm" onClick={() => handleRemoveRelated(selectedProduct.id, rp.id)}>
                    Delete
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <p>No related products found.</p>
          )}
        </ModalBody>
      </Modal>

      <Modal isOpen={detailsModal} toggle={() => setDetailsModal(!detailsModal)} size="lg">
        <ModalHeader toggle={() => setDetailsModal(false)}>Product Details</ModalHeader>
        <ModalBody>
          {detailsProduct ? (
            <>
              <h5>{detailsProduct.name}</h5>
              <p>{detailsProduct.description}</p>
              <p>
                <strong>Category:</strong> {detailsProduct.category?.name || "-"}
              </p>
              <p>
                <strong>Tags:</strong> {(detailsProduct.tags || []).map((t) => t.name).join(", ") || "-"}
              </p>
              <p>
                <strong>Price:</strong> ${Number(detailsProduct.price).toFixed(2)}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <Badge pill className={`font-size-12 badge-soft-${AVAILABILITY_COLOR[(detailsProduct.status || "available").toString().toLowerCase()] || "secondary"} text-capitalize px-3 py-1`}>
                  {(detailsProduct.status || "available").toString().toLowerCase()}
                </Badge>
              </p>
              <div className="mt-3">
                <strong>Images</strong>
                <div className="d-flex flex-wrap gap-2 mt-2">
                  {(detailsProduct.images || []).length > 0 ? (
                    detailsProduct.images.map((img) => (
                      <img key={img.id} src={img.url} alt="product" style={{ width: 100, height: 100, objectFit: "cover", borderRadius: 6 }} />
                    ))
                  ) : (
                    <div>No images</div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div>No product selected</div>
          )}
        </ModalBody>
      </Modal>

      <Modal isOpen={relatedModal} toggle={() => setRelatedModal(false)}>
        <ModalHeader toggle={() => setRelatedModal(false)}>Related Products – {relatedProduct?.name}</ModalHeader>
        <ModalBody>
          <Form>
            <div className="mb-3">
              <Label>Select Related Products</Label>
              <Select
                isMulti
                options={relatedOptions.map((opt) => ({ value: opt.id, label: opt.name }))}
                value={selectedRelated.map((id) => {
                  const found = relatedOptions.find((o) => o.id === id);
                  return { value: id, label: found?.name || id };
                })}
                onChange={(selected) => setSelectedRelated(selected.map((s) => s.value))}
                className="basic-multi-select"
                classNamePrefix="select"
                styles={{
                  control: (base) => ({ ...base, borderColor: "#dee2e6", borderRadius: "6px", minHeight: "38px", boxShadow: "none" }),
                  menu: (base) => ({ ...base, zIndex: 9999 }),
                  option: (base, { isSelected }) => ({ ...base, backgroundColor: isSelected ? "#0d6efd" : "white", color: isSelected ? "white" : "#212529" }),
                }}
              />
            </div>
            <div className="text-end">
              <Button color="success" type="button" onClick={saveRelated}>
                Save
              </Button>
            </div>
          </Form>
        </ModalBody>
      </Modal>

      <div className="page-content">
        <div className="container-fluid">
          <Breadcrumbs title="Products" breadcrumbItem="List" />
          <Row>
            {isLoading ? (
              <Spinners setLoading={setLoading} />
            ) : (
              <Col xs="12">
                <Card>
                  <CardBody>
                    <TableContainer
                      columns={columns}
                      data={products || []}
                      isGlobalFilter={true}
                      isAddButton={true}
                      isCustomPageSize={true}
                      handleUserClick={openCreate}
                      isPagination={true}
                      SearchPlaceholder="Search product..."
                      buttonClass="btn btn-success btn-rounded waves-effect waves-light mb-2 me-2"
                      buttonName="Add New Product"
                      tableClass="align-middle table-nowrap dt-responsive nowrap w-100 dataTable no-footer dtr-inline"
                      theadClass="table-light"
                      pagination="pagination"
                      paginationWrapper="dataTables_paginate paging_simple_numbers pagination-rounded"
                    />
                  </CardBody>
                </Card>
              </Col>
            )}
          </Row>

          <Modal isOpen={modal} toggle={closeModal} size="lg">
            <ModalHeader toggle={closeModal}>{isEdit ? "Edit Product" : "Add Product"}</ModalHeader>
            <ModalBody>
              <Form
                onSubmit={(e) => {
                  e.preventDefault();
                  validation.handleSubmit();
                }}
              >
                <div className="mb-3">
                  <Label>Product Name</Label>
                  <Input name="name" type="text" placeholder="Enter product name" onChange={validation.handleChange} onBlur={validation.handleBlur} value={validation.values.name || ""} invalid={validation.touched.name && !!validation.errors.name} />
                  {validation.touched.name && validation.errors.name ? <FormFeedback>{validation.errors.name}</FormFeedback> : null}
                </div>

                <div className="mb-3">
                  <Label>Description</Label>
                  <Input name="description" type="textarea" rows="3" placeholder="Enter description" onChange={validation.handleChange} onBlur={validation.handleBlur} value={validation.values.description || ""} invalid={validation.touched.description && !!validation.errors.description} />
                  {validation.touched.description && validation.errors.description ? <FormFeedback>{validation.errors.description}</FormFeedback> : null}
                </div>

                <div className="mb-3">
                  <Label>Price</Label>
                  <Input name="price" type="number" step="0.01" placeholder="Enter price" onChange={validation.handleChange} onBlur={validation.handleBlur} value={validation.values.price || ""} invalid={validation.touched.price && !!validation.errors.price} />
                  {validation.touched.price && validation.errors.price ? <FormFeedback>{validation.errors.price}</FormFeedback> : null}
                </div>

                <div className="mb-3">
                  <Label>Category</Label>
                  <Input name="categoryId" type="select" onChange={validation.handleChange} onBlur={validation.handleBlur} value={validation.values.categoryId || ""} invalid={validation.touched.categoryId && !!validation.errors.categoryId}>
                    <option value="">Select Category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </Input>
                  {validation.touched.categoryId && validation.errors.categoryId ? <FormFeedback>{validation.errors.categoryId}</FormFeedback> : null}
                </div>

                <div className="mb-3">
                  <Label>Tags (multi-select)</Label>
                  <Input name="tags" type="select" multiple className="form-select" onChange={(e) => validation.setFieldValue("tags", Array.from(e.target.selectedOptions, (opt) => parseInt(opt.value)))} value={validation.values.tags || []}>
                    {tags.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </Input>
                </div>

                <div className="mb-3">
                  <Label>Status</Label>
                  <Input name="status" type="select" className="form-select" onChange={validation.handleChange} onBlur={validation.handleBlur} value={validation.values.status || "available"}>
                    <option value="available">Available</option>
                    <option value="unavailable">Unavailable</option>
                  </Input>
                  {validation.touched.status && validation.errors.status ? <FormFeedback type="invalid" className="d-block">{validation.errors.status}</FormFeedback> : null}
                </div>

                {!isEdit && (
                  <div className="mb-3">
                    <Label>Images (optional, up to 4)</Label>
                    <Input type="file" multiple accept="image/*" onChange={onFilesChange} />
                    {selectedFiles && selectedFiles.length > 0 && <div className="mt-2 d-flex gap-2">{selectedFiles.map((f, idx) => (<div key={idx} style={{ fontSize: 12 }}>{f.name}</div>))}</div>}
                  </div>
                )}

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
    </React.Fragment>
  );
};

Products.propTypes = {
  preGlobalFilteredRows: PropTypes.any,
};

export default Products;


