import React from 'react';
import Carousel from './Carousel';
import Cabinet from './Cabinet';

const MainPage = () => (
  <div className="flex flex-col items-center w-full">
    <Carousel />
    <Cabinet />
  </div>
);

export default MainPage;