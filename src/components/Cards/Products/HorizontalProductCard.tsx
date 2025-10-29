type Props = {
  title: string;
  image: string;
  offPrice: string;
  amazingPrice: string;
  price: string;
};

export const HorizontalProductCard = ({
  title,
  image,
  offPrice,
  amazingPrice,
  price,
}: Props) => {
  return (
    <div className="bg-white p-3 br-30px">
      <div className="d-flex">
        <div className="d-flex flex-grow-1 flex-basis-0 p-2">
          <img src={image} className="mw-120px objectFitCover" />
        </div>

        <div className="d-flex flex-grow-2 flex-basis-0 flex-column">
          <p className="mt-4 minHeight60px lineHeight20px">{title}</p>

          <div className="d-flex justify-content-between align-items-center">
            <del className="text-muted fs-7">{price}</del>
            <span className="text-secondary fs-7">{offPrice} تومان تخفیف</span>
          </div>

          <div className="text-start mt-2">
            <span className="text-primary fs-5 ms-2 fw-bold">
              {amazingPrice}
            </span>
            <span>تومان</span>
          </div>
        </div>
      </div>
    </div>
  );
};
