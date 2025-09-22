import React from 'react';

const AboutPage = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4">About Wise</h1>
      <p className="mb-6">
        Wise is a global technology company, building the best way to move and manage money 
        across borders with transparency and low fees.
      </p>

      {/* 2 Pics */}
      <div className="flex justify-center gap-6">
        <img
          src="/pic1.jpg"
          alt="Wise Pic 1"
          className="w-36 h-36 rounded-lg shadow-md object-cover"
        />
        <img
          src="/pic2.jpg"
          alt="Wise Pic 2"
          className="w-36 h-36 rounded-lg shadow-md object-cover"
        />
      </div>
    </div>
  );
};

export default AboutPage;
