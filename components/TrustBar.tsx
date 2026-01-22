
import React from 'react';

const TrustBar: React.FC = () => {
  const stats = [
    { value: '500+', label: 'UK Workplaces' },
    { value: '48hr', label: 'Typical Install' },
    { value: '5★', label: 'Rated Service' },
  ];

  return (
    <div className="bg-light-grey py-10 border-y border-grey">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-around items-center space-y-8 md:space-y-0 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-4xl md:text-5xl font-bold text-primary-brown">{stat.value}</span>
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-widest mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
