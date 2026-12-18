import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';

const HomePage: React.FC = () => (
  <>
    <Hero />
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <img
        src="/Lindin%20Banner.png"
        alt="LinkedIn banner for Sudheer Kosireddi"
        className="block h-auto w-full rounded-2xl shadow-xl"
      />
      <img
        src="/Linkdin%20photo.png"
        alt="Sudheer Kosireddi profile photo"
        className="relative -mt-8 ml-5 h-16 w-16 rounded-full border-4 border-white object-cover shadow-lg dark:border-gray-900 sm:-mt-12 sm:ml-8 sm:h-24 sm:w-24"
      />
    </div>
    <About />
  </>
);

export default HomePage;
