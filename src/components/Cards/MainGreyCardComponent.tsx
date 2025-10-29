import { useEffect, useState } from "react";
import { PiPercentBold } from "react-icons/pi";
import { VerticalProductCard } from "./Products/VerticalProductCard";
import { HorizontalProductCard } from "./Products/HorizontalProductCard";
import { getTimeUntilMidnightString } from "../../../utils/midnight";

type Props = {
  showtimer: boolean;
};

export const MainGreyCardComponent = ({ showtimer }: Props) => {
  const [seconds, setSeconds] = useState<string>(getTimeUntilMidnightString());
  useEffect(() => {
    setInterval(() => {
      setSeconds(getTimeUntilMidnightString());
    }, 1000);
  }, []);

  return (
    <>
      <div className="bg-dark-grey p-4 br-30px">
        <div className="d-flex justify-content-between align-items-center">
          <h4>
            <PiPercentBold className="text-secondary ms-2" size={30} />
            تخفیف های روزانه دسترسی
          </h4>

          {showtimer ? <span className="fs-4">{seconds}</span> : ""}
        </div>

        <div className="row mt-4">
          <div className="col-12 col-lg-8">
            <div className="row">
              <div className="col-12 col-md-6">
                <VerticalProductCard
                  price="2,190,000"
                  offPrice="300,000"
                  amazingPrice="1,890,000"
                  image="/images/products/product-1.jpg"
                  title="هندزفری بلوتوثی دورگردنی مک دودو مدل Mcdodo HP-0210"
                ></VerticalProductCard>
              </div>

              <div className="col-12 col-md-6">
                <VerticalProductCard
                  price="1,897,000"
                  offPrice="300,000"
                  amazingPrice="1,897,000"
                  image="/images/products/product-2.jpg"
                  title="پاوربانک وایرلس شارژ مگ سیف 5000 میلی آمپر پاورولوژی مدل Powerology PP063"
                ></VerticalProductCard>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-4">
            <div className="row">
              <div className="col-12 pb-3">
                <HorizontalProductCard
                  price="2,190,000"
                  offPrice="300,000"
                  amazingPrice="1,890,000"
                  image="/images/products/product-3.jpg"
                  title="شارژر دیواری 30 واتی Zolo انکر مدل Anker A2698"
                ></HorizontalProductCard>
              </div>

              <div className="col-12 pb-3">
                <HorizontalProductCard
                  price="2,190,000"
                  offPrice="300,000"
                  amazingPrice="1,890,000"
                  image="/images/products/product-4.jpg"
                  title="شارژر دیواری 30 واتی Zolo انکر مدل Anker A2698"
                ></HorizontalProductCard>
              </div>

              <div className="col-12 pb-3">
                <HorizontalProductCard
                  price="2,190,000"
                  offPrice="300,000"
                  amazingPrice="1,890,000"
                  image="/images/products/product-5.jpg"
                  title="شارژر دیواری 30 واتی Zolo انکر مدل Anker A2698"
                ></HorizontalProductCard>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
