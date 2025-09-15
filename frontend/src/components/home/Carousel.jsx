import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import { Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import api from '../../api/api'; // Adjust path as needed

const Carousel = () => {
  const [advertisements, setAdvertisements] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.warehouse.getAdvertisements().then(res => setAdvertisements(res.data));
  }, []);

  const loadDetail = (productId) => {
    navigate(`/detail/${productId}`);
  };

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    centerMode: true,
    centerPadding: '60px'
  };

  return (
    <Box className="my-8 mx-auto max-w-4xl">
      <Slider {...settings}>
        {advertisements.map(item => (
          <Box key={item.id} className="flex justify-center items-center h-[400px]">
            <img
              src={item.image}
              alt=""
              className="border border-gray-300 rounded-xl h-[400px] object-cover cursor-pointer"
              onClick={() => loadDetail(item.productId)}
            />
          </Box>
        ))}
      </Slider>
    </Box>
  );
};

export default Carousel;