import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to Wise</h1>
      <p className="mb-6">
        The simplest way to send money abroad with low fees and real exchange rates.
      </p>

      {/* 1 Pic */}
      <img
        src="/home.jpeg"
        alt="Wise Home"
        className="w-64 h-40 mx-auto rounded-lg shadow-lg object-cover"
      />
    </div>
  );
};

export default HomePage;
