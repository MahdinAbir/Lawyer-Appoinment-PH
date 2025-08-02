import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router'; 
import Loader from './Loader';


const Lawyer = () => {
  const [lawyers, setLawyers] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/lawyers.JSON")
      .then((res) => res.json())
      .then((data) => {
        setLawyers(data);
        setLoading(false);
      });
  }, []);

  const handleShowMore = () => {
    setVisibleCount(lawyers.length); // show all
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div>
      <div>
        <h1 className='text-3xl font-bold text-center'>Our Best Lawyers</h1>
        <h5 className='text-center md:mx-20 mx-10 lg:mx-40'>
          Our platform connects you with verified, experienced lawyers across various specialties — all at your convenience. Whether it's routine legal advice or an urgent consultation, book appointments in minutes and get professional legal support you can rely on.
        </h5>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
        {lawyers.slice(0, visibleCount).map((lawyer) => (
          <div
            key={lawyer.id}
            className="flex items-center p-5 rounded-xl shadow-md bg-white w-full max-w-2xl mx-auto lg:mx-36"
          >
            {/* Lawyer Image */}
            <div className="w-24 h-24 bg-gray-200 rounded-md mr-6 flex-shrink-0">
              <div className="avatar">
                <div className="ring-offset-base-100 w-24 rounded-full ring-2 ring-offset-2">
                  <img src={lawyer.image} />
                </div>
              </div>
            </div>

            {/* Lawyer Info */}
            <div className="flex-grow">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">Available</span>
                <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">
                  {lawyer.experience} Years Experience
                </span>
              </div>

              <h3 className="text-lg font-semibold">{lawyer.name}</h3>
              <p className="text-sm text-gray-700">{lawyer.speciality} Expert</p>
              <p className="text-sm text-gray-500 mt-1 mb-3">
                <span className="inline-block mr-1">🆔</span>
                License No: {lawyer.licenseNumber}
              </p>

              <NavLink
                to={`/lawyerdetails/${lawyer.licenseNumber}`}
                className="mt-5 px-4 py-1 border border-blue-300 text-blue-600 rounded-full hover:bg-blue-200 cursor-pointer transition"
              >
                View Details
              </NavLink>
            </div>
          </div>
        ))}
      </div>

      {/* Show More Button */}
      {visibleCount < lawyers.length && (
        <div className="text-center my-6">
          <button
            onClick={handleShowMore}
            className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
          >
            Show More
          </button>
        </div>
      )}
    </div>
  );
};

export default Lawyer;
