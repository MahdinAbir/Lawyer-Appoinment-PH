import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import App from "../App";
import Lawyer from "../Components/Lawyer";
import LawyerDetails from "../Components/lawyerDetails";
import Banner from "../Components/Banner";
import Bookings from "../Components/Bookings";
import Blog from "../Components/Blog";
import Error from "../Components/Error";
import Navbar from "../Components/Navbar";
import Success from "../Components/Success";

export const router = createBrowserRouter([
  {



    
    path: "/",
    Component:App,
    children:[
        {
            index:true,
            path: "/",
            element: <div> 
                <Banner></Banner>
                <Lawyer></Lawyer>
                <Success></Success>

                
                 </div>
        },
        {
            
            path: "/lawyerdetails/:id",
            Component:LawyerDetails,
        },
        {
            
            path: "/bookings",
            element: <Bookings></Bookings>
        },
        {
            
            path: "/blogs",
            element: <Blog></Blog>
        },
        {
            
            path: "/contact",
            element: <Bookings></Bookings>
        }


    ]



  },

  {
    path: "/*",
    element: <div> <Navbar> </Navbar>
    <Error></Error>

     </div>
  },
]);