import React from 'react';

const PageSkeleton = () => {
  return (
    <div className="w-full animate-pulse">
      {/* Hero Skeleton */}
      <section className="pt-15 pb-24 lg:pt-28 lg:pb-36 px-4 md:px-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="h-8 w-32 bg-gray-200 rounded-full mb-8"></div>
          <div className="h-16 md:h-20 w-full bg-gray-200 rounded-2xl mb-4"></div>
          <div className="h-16 md:h-20 w-3/4 bg-gray-200 rounded-2xl mb-8"></div>
          <div className="h-6 w-full max-w-md bg-gray-200 rounded-full mb-3"></div>
          <div className="h-6 w-full max-w-sm bg-gray-200 rounded-full mb-12"></div>
          <div className="flex gap-4">
            <div className="h-16 w-40 bg-gray-200 rounded-full"></div>
            <div className="h-16 w-16 bg-gray-200 rounded-full"></div>
          </div>
        </div>
        <div className="h-[500px] md:h-[600px] bg-gray-200 rounded-[3rem]"></div>
      </section>

      {/* Grid Section Skeleton (For Cards/Features) */}
      <section className="py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col items-center mb-16">
          <div className="h-8 w-24 bg-gray-200 rounded-full mb-6"></div>
          <div className="h-12 md:h-16 w-full max-w-xl bg-gray-200 rounded-2xl"></div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-gray-50 h-80 rounded-[2.5rem] p-8 border border-gray-100 flex flex-col justify-end">
              <div className="h-8 w-3/4 bg-gray-200 rounded-full mb-4"></div>
              <div className="h-4 w-full bg-gray-200 rounded-full mb-2"></div>
              <div className="h-4 w-5/6 bg-gray-200 rounded-full"></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default PageSkeleton;
