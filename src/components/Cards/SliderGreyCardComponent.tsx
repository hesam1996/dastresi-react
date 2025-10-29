import { CarouselSliderComponent } from "../SliderComponent/CarouselSliderComponent";

type Props = {
  products: React.ReactNode[];
  sectionTitle: string;
  link: string;
};

export const SliderGreyCardComponent = ({
  products,
  sectionTitle,
  link,
}: Props) => {
  return (
    <>
      <div className="bg-dark-grey p-4 br-30px">
        <div className="d-flex justify-content-between align-items-center">
          <h4>{sectionTitle}</h4>

          <a href={link} className="fs-4">
            مشاهده همه محصولات
          </a>
        </div>

        <div className="row mt-4">
          <div className="col-12">
            <CarouselSliderComponent
              items={products}
              spaceBetween={10}
              slidesPerView={4}
            />
          </div>
        </div>
      </div>
    </>
  );
};
