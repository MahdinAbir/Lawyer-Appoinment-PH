// Success.jsx
import React from 'react';
import CountUp from 'react-countup';

const stats = [
  {
    id: 1,
    icon: 'https://i.postimg.cc/ncRdJhYj/success-doctor.png', 
    count: 199,
    label: 'Total Lawyer',
  },
  {
    id: 2,
    icon: 'https://i.postimg.cc/7hXKbxFR/success-review.png',
    count: 467,
    label: 'Total Reviews',
  },
  {
    id: 3,
    icon: 'https://i.postimg.cc/441LW5Y1/success-patients.png',
    count: 1900,
    label: 'Cases Initiated',
  },
  {
    id: 4,
    icon: 'https://i.postimg.cc/dttWpydc/success-staffs.png',
    count: 300,
    label: 'Total Staffs',
  },
];

const Success = () => {
  return (
    <section className="w-full px-6 py-10 bg-white text-center">
      <h2 className="text-3xl font-bold mb-2">We Provide Best Law Services</h2>
      <p className="text-gray-600 mb-10">
        Our platform connects you with verified, experienced Lawyers across various specialties — all at your convenience.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {stats.map(({ id, icon, count, label }) => (
          <div key={id} className="bg-gray-100 rounded-xl shadow-sm p-6 flex flex-col items-center">
            <img src={icon} alt={label} className="w-12 h-12 mb-4" />
            <h3 className="text-2xl font-bold text-gray-800">
              <CountUp end={count} duration={2} />+
            </h3>
            <p className="text-sm text-gray-600 mt-1">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Success;
