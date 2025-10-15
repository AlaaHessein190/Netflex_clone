import React from 'react';
import { useLoaderData } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const BannerSlider = () => {
  const data = useLoaderData();
  const movies = data.data.data.slice(0, 4); //خدنا اول اربع افلام بس 

  return (
    <div className="w-full">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
        loop={true}
      >
        {movies.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="relative h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden ">
              <img
                 src={item.poster_path} 
                alt={item.original_title} 
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-center p-4">
                <h2 className="text-white text-2xl font-bold mb-2">{item.original_title}</h2>
                <p className="text-white max-w-md">{item.overview}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BannerSlider;
