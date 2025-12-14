import React from "react"
import PropTypes from "prop-types"
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
  Table,
} from "reactstrap"
import img7 from "/src/assets/images/product/img-7.png"
import img4 from "/src/assets/images/users/avatar-4.jpg"

const OrdersModal = (props) => {
  const { isOpen, toggle, transaction } = props;
  console.log(transaction,'transaction');
  return (
    <Modal
      isOpen={isOpen}
      role="dialog"
      autoFocus={true}
      centered={true}
      className="exampleModal"
      tabIndex="-1"
      toggle={toggle}
    >
      <div className="modal-content">
        <ModalHeader toggle={toggle}>Order Details</ModalHeader>
        <ModalBody>
          <p className="mb-2">
            Product id: <span className="text-primary">{transaction?.id || "#SK2540"}</span>
          </p>
          <p className="mb-4">
            Billing Name: <span className="text-primary">{transaction?.user?.name || "Neal Matthews"}</span>
          </p>

          <div className="table-responsive">
            <Table className="table align-middle table-nowrap">
              <thead>
                <tr>
                  <th scope="col">Product</th>
                  <th scope="col">Product Name</th>
                  <th scope="col">Price</th>
                </tr>
              </thead>
              <tbody>

                {
                  transaction?.items?.map((product, index) => (
                    <tr key={index}>
                      <th scope="row">
                        <div>
                          <img src={product?.product?.images[0]?.url || img4} alt="" className="avatar-sm rounded-circle" />
                        </div>
                      </th>
                      <td>
                        <div>
                          <h5 className="text-truncate font-size-14">
                            {product?.product?.name || "Half sleeve T-shirt"}
                          </h5>
                          <p className="text-muted mb-0">$ {product?.product?.price || 145} x {product?.quantity || 1}</p>
                        </div>
                      </td>
                      <td>$ {product?.product?.price * product?.quantity || 145}</td>
                    </tr>
                  ))}
               
                {/* <tr>
                  <th scope="row">
                    <div>
                      <img src={img7} alt="" className="avatar-sm" />
                    </div>
                  </th>
                  <td>
                    <div>
                      <h5 className="text-truncate font-size-14">
                        Wireless Headphone (Black)
                      </h5>
                      <p className="text-muted mb-0">$ 225 x 1</p>
                    </div>
                  </td>
                  <td>$ 255</td>
                </tr> */}
               
                <tr>
                  <td colSpan="2">
                    <h6 className="m-0 text-right">Shipping:</h6>
                  </td>
                  <td>Free</td>
                </tr>
                <tr>
                  <td colSpan="2">
                    <h6 className="m-0 text-right">Total:</h6>
                  </td>
                  <td>$ {transaction?.totalAmount || 400}</td>
                </tr>
              </tbody>
            </Table>
          </div>
        </ModalBody>
        <ModalFooter>
          <Button type="button" color="secondary" onClick={toggle}>
            Close
          </Button>
        </ModalFooter>
      </div>
    </Modal>
  )
}

OrdersModal.propTypes = {
  toggle: PropTypes.func,
  isOpen: PropTypes.bool,
}

export default OrdersModal
