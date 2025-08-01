import React from 'react';

const Lawyers = () => {
    return (
        <div>

            <div className="flex items-center p-5 rounded-xl shadow-md bg-white w-full max-w-2xl mx-auto">
      {/* Placeholder for Image */}
      <div className="w-24 h-24 bg-gray-200 rounded-md mr-6 flex-shrink-0" />

      {/* Lawyer Info */}
      <div className="flex-grow">
        {/* Badges */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-700">
            Available
          </span>
          <span className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700">
            5+ Years Experience
          </span>
        </div>

        {/* Name & Details */}
        <h3 className="text-lg font-semibold">Awlad Hossain</h3>
        <p className="text-sm text-gray-700">Criminal Expert</p>
        <p className="text-sm text-gray-500 mt-1">
          <span className="inline-block mr-1">🆔</span>
          License No: BD 12451254
        </p>

        {/* Button */}
        <button className="mt-3 px-4 py-1 border border-blue-300 text-blue-600 rounded-full hover:bg-blue-50 transition">
          View Details
        </button>
      </div>
    </div>
            
        </div>
    );
};

export default Lawyers;