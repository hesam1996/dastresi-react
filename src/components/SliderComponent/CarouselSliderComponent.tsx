import { Swiper, SwiperSlide } from "swiper/react";
import "../../../node_modules/swiper/swiper.css";
import "../../../node_modules/swiper/modules/navigation.css";
import { Navigation } from "swiper/modules";

type Props = {
  items: React.ReactNode[];
  spaceBetween?: number;
  slidesPerView?: number;
};

export const CarouselSliderComponent = ({
  items,
  spaceBetween = 30,
  slidesPerView = 6,
}: Props) => {
  return (
    <Swiper
      className="mySwiper"
      spaceBetween={spaceBetween}
      slidesPerView={slidesPerView}
      modules={[Navigation]}
      navigation
      pagination={{ clickable: true }}
      onSlideChange={() => console.log("slide change")}
      onSwiper={(swiper) => console.log(swiper)}
    >
      {items.map((item) => (
        <SwiperSlide>{item}</SwiperSlide>
      ))}
    </Swiper>
  );
};
