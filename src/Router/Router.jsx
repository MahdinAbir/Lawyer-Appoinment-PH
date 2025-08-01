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
            
            path: "/blog",
            element: <Bookings></Bookings>
        },
        {
            
            path: "/contact",
            element: <Bookings></Bookings>
        }


    ]
  },
]);