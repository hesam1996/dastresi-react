import { Swiper, SwiperSlide } from "swiper/react";
import "../../../node_modules/swiper/swiper.css";
import "../../../node_modules/swiper/modules/navigation.css";
import { Pagination } from "swiper/modules";

const FullScreenSliderComponent = () => {
  return (
    <Swiper
      spaceBetween={0}
      slidesPerView={1}
      modules={[Pagination]}
      navigation
      pagination={{ clickable: true }}
      onSlideChange={() => console.log("slide change")}
      onSwiper={(swiper) => console.log(swiper)}
    >
      <SwiperSlide>
        <img className="w-100 br-30px" src="/images/slider/item-1.png" alt="" />
      </SwiperSlide>

      <SwiperSlide>
        <img className="w-100 br-30px" src="/images/slider/item-2.png" alt="" />
      </SwiperSlide>

      <SwiperSlide>
        <img className="w-100 br-30px" src="/images/slider/item-3.png" alt="" />
      </SwiperSlide>
    </Swiper>
  );
};

export default FullScreenSliderComponent;
