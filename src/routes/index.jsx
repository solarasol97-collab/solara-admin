import React from "react";
import { Navigate } from "react-router-dom";

// // Profile
import UserProfile from "../pages/Authentication/user-profile";

// // Authentication related pages
import Login from "../pages/Authentication/Login";
import Logout from "../pages/Authentication/Logout";
import Register from "../pages/Authentication/Register";
import ForgetPwd from "../pages/Authentication/ForgetPassword";

// // Dashboard
import Dashboard from "../pages/Dashboard/index";


// Customers
import Customers from "../pages/Customers/index";
import Orders from "../pages/Orders/index";
import Products from "../pages/Products";
import Categories from "../pages/Categories";
import Tags from "../pages/Tags";
import Reservations from "../pages/Reservations";
// import RelatedProducts from "../pages/RelatedProducts";

const authProtectedRoutes = [
  { path: "/dashboard", component: <Dashboard /> },
  { path: "/customers", exact: true, component: <Customers /> },
  { path: "/orders", exact: true, component: <Orders /> },
  { path: "/categories", exact: true, component: <Categories /> },
  { path: "/tags", exact: true, component: <Tags /> },
  { path: "/products", exact: true, component: <Products /> },
  // { path: "/related-product", exact: true, component: <RelatedProducts /> },
  { path: "/reservations", exact: true, component: <Reservations /> },



  //profile
  { path: "/profile", component: <UserProfile /> },

  // this route should be at the end of all other routes
  // eslint-disable-next-line react/display-name
  { path: "/", exact: true, component: <Navigate to="/dashboard" /> },
];

const publicRoutes = [
  { path: "/logout", component: <Logout /> },
  { path: "/login", component: <Login /> },
  { path: "/forgot-password", component: <ForgetPwd /> },
  { path: "/register", component: <Register /> },
];

export { authProtectedRoutes, publicRoutes };
