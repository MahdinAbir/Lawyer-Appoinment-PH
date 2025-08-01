import React, { use } from 'react';
import Lawyers from './Lawyers';
import { NavLink } from 'react-router';
const lawyerPromise = fetch("/lawyers.JSON").then((res)=>res.json());

const Lawyer = () => {

    
    const lawyers = use(lawyerPromise);
    console.log(lawyers);



    return (
        <div>
            
            <div>

<h1 className='text-3xl font-bold text-center ' > Our Best Lawyers </h1>
<h5 className='text-center md:mx-20 mx-10 lg:mx-40  ' >
    Our platform connects you with verified, experienced lawyers across various specialties — all at your convenience. Whether it's routine legal advice or an urgent consultation, book appointments in minutes and get professional legal support you can rely on.
</h5>


            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
  {/* Each LawyerCard goes here */}

{
    lawyers.map( (lawyer)=> (

         <div key={lawyer.id} className="flex items-center p-5 rounded-xl shadow-md bg-white w-full max-w-2xl mx-auto lg:mx-36 ">
      {/* Placeholder for Image */}
      <div className="w-24 h-24 bg-gray-200 rounded-md mr-6 flex-shrink-0">

<div className="avatar">
  <div className=" ring-offset-base-100 w-24 rounded-full ring-2 ring-offset-2">
    <img src={lawyer.image} />
  </div>
</div>

        </div>

      

      {/* Lawyer Info */}
      <div className="flex-grow  ">
        {/* Badges */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
            Available
          </span>
          <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">
            {lawyer.experience} Years Experience
          </span>
        </div>

        {/* Name & Details */}
        <h3 className="text-lg font-semibold"> {lawyer.name} </h3>
        <p className="text-sm text-gray-700">{lawyer.speciality} Expert </p>
        <p className="text-sm text-gray-500 mt-1 mb-3 ">
          <span className="inline-block mr-1">🆔</span>
          License No: {lawyer.licenseNumber}
        </p>

        {/* Button */}
        <NavLink to={`/lawyerdetails/${lawyer.id}`} className="mt-5 px-4 py-1 border border-blue-300 text-blue-600 rounded-full hover:bg-blue-200 cursor-pointer transition">
        View Details
        </NavLink>
      </div>
    </div> ) )
}



  



  
</div>



            




        </div>
    );
};

export default Lawyer;