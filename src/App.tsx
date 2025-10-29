import HeaderComponent from "./components/HeaderComponent/HeaderComponent";
import FullScreenSliderComponent from "./components/SliderComponent/FullScreenSliderComponent";
import { CarouselSliderComponent } from "./components/SliderComponent/CarouselSliderComponent";
import { MainGreyCardComponent } from "./components/Cards/MainGreyCardComponent";
import { SliderGreyCardComponent } from "./components/Cards/SliderGreyCardComponent";
import { VerticalProductCard } from "./components/Cards/Products/VerticalProductCard";
import { WhyChooseUsComponent } from "./components/HomepageComponents/WhyChoosUsComponent";

function App() {
  const categoriesSliderArray = [
    <img src="/images/slider-carousel/item-1.png" className="w-100" />,
    <img src="/images/slider-carousel/item-2.png" className="w-100" />,
    <img src="/images/slider-carousel/item-3.png" className="w-100" />,
    <img src="/images/slider-carousel/item-4.png" className="w-100" />,
    <img src="/images/slider-carousel/item-5.png" className="w-100" />,
    <img src="/images/slider-carousel/item-6.png" className="w-100" />,
    <img src="/images/slider-carousel/item-7.png" className="w-100" />,
    <img src="/images/slider-carousel/item-8.png" className="w-100" />,
    <img src="/images/slider-carousel/item-9.png" className="w-100" />,
  ];

  const inStockNowProducts = [
    <VerticalProductCard
      price="2,300,000"
      offPrice="300,000"
      amazingPrice="2,000,000"
      image="/images/products/product-6.jpg"
      title=""
    ></VerticalProductCard>,
    <VerticalProductCard
      price="2,300,000"
      offPrice="300,000"
      amazingPrice="2,000,000"
      image="/images/products/product-7.jpg"
      title=""
    ></VerticalProductCard>,
    <VerticalProductCard
      price="2,300,000"
      offPrice="300,000"
      amazingPrice="2,000,000"
      image="/images/products/product-8.jpg"
      title=""
    ></VerticalProductCard>,
    <VerticalProductCard
      price="2,300,000"
      offPrice="300,000"
      amazingPrice="2,000,000"
      image="/images/products/product-9.jpg"
      title=""
    ></VerticalProductCard>,
    <VerticalProductCard
      price="2,300,000"
      offPrice="300,000"
      amazingPrice="2,000,000"
      image="/images/products/product-4.jpg"
      title=""
    ></VerticalProductCard>,
    <VerticalProductCard
      price="2,300,000"
      offPrice="300,000"
      amazingPrice="2,000,000"
      image="/images/products/product-3.jpg"
      title=""
    ></VerticalProductCard>,
    <VerticalProductCard
      price="2,300,000"
      offPrice="300,000"
      amazingPrice="2,000,000"
      image="/images/products/product-2.jpg"
      title=""
    ></VerticalProductCard>,
    <VerticalProductCard
      price="2,300,000"
      offPrice="300,000"
      amazingPrice="2,000,000"
      image="/images/products/product-1.jpg"
      title=""
    ></VerticalProductCard>,
  ];

  const MostSellsProducts = [
    <VerticalProductCard
      price="2,200,000"
      offPrice="200,000"
      amazingPrice="2,000,000"
      image="/images/products/product-11.jpg"
      title=""
    ></VerticalProductCard>,
    <VerticalProductCard
      price="2,300,000"
      offPrice="300,000"
      amazingPrice="2,000,000"
      image="/images/products/product-10.jpg"
      title=""
    ></VerticalProductCard>,
    <VerticalProductCard
      price="2,300,000"
      offPrice="300,000"
      amazingPrice="2,000,000"
      image="/images/products/product-3.jpg"
      title=""
    ></VerticalProductCard>,
    <VerticalProductCard
      price="2,300,000"
      offPrice="300,000"
      amazingPrice="2,000,000"
      image="/images/products/product-5.jpg"
      title=""
    ></VerticalProductCard>,
    <VerticalProductCard
      price="2,300,000"
      offPrice="300,000"
      amazingPrice="2,000,000"
      image="/images/products/product-4.jpg"
      title=""
    ></VerticalProductCard>,
    <VerticalProductCard
      price="2,300,000"
      offPrice="300,000"
      amazingPrice="2,000,000"
      image="/images/products/product-7.jpg"
      title=""
    ></VerticalProductCard>,
    <VerticalProductCard
      price="2,300,000"
      offPrice="300,000"
      amazingPrice="2,000,000"
      image="/images/products/product-2.jpg"
      title=""
    ></VerticalProductCard>,
    <VerticalProductCard
      price="2,300,000"
      offPrice="300,000"
      amazingPrice="2,000,000"
      image="/images/products/product-1.jpg"
      title=""
    ></VerticalProductCard>,
  ];

  return (
    <>
      {/* Header */}
      <HeaderComponent></HeaderComponent>

      {/* fullscreen slider */}
      <div className="container mt-4">
        <div className="row">
          <div className="col-12">
            <FullScreenSliderComponent></FullScreenSliderComponent>
          </div>
        </div>
      </div>

      {/* daily discounts */}
      <div className="container mt-4">
        <div className="row">
          <div className="col-12">
            <MainGreyCardComponent showtimer={true}></MainGreyCardComponent>
          </div>
        </div>
      </div>

      {/* categories */}
      <div className="container mt-5">
        <div className="row">
          <div className="col-12 text-center">
            <h4>دسته‌بندی‌های منتخب</h4>
          </div>
        </div>

        <div className="row mt-3">
          <div className="col-12">
            <CarouselSliderComponent
              items={categoriesSliderArray}
            ></CarouselSliderComponent>
          </div>
        </div>
      </div>

      {/* It’s in stock now. */}
      <div className="container mt-5">
        <div className="row">
          <div className="col-12">
            <SliderGreyCardComponent
              products={inStockNowProducts}
              sectionTitle="همین الان موجود شد"
              link="#"
            />
          </div>
        </div>
      </div>

      {/* Why Choose us */}
      <div className="container mt-5">
        <div className="row">
          <div className="col-12">
            <h4 className="text-center text-black fw-bold">
              چرا دسترسی رو برای خرید انتخاب کنیم؟
            </h4>
          </div>
        </div>

        <div className="row mt-5">
          <div className="col-12 col-sm-6 col-lg-3">
            <WhyChooseUsComponent
              title="مشاوره تخصصی برای خرید محصول"
              description="برای خرید هر محصول با تیم دسترسی در ارتباط باشید تا بهترین انتخاب رو انجام دهید"
              image="/public/images/icons/icon1.png"
              key={1000}
            />
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <WhyChooseUsComponent
              title="قیمت مناسب با بالاترین کیفیت"
              description="گروه دسترسی در تلاش است که کالای با کیفیت را با مناسب‌ترین قیمت به دست شما برساند."
              image="/public/images/icons/icon2.png"
              key={1000}
            />
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <WhyChooseUsComponent
              title="ارسال سریع"
              description="ارسال از طریق تیپاکس، پست پیشتاز و پیک موتوری (ویژه تهران) صورت می گیرد."
              image="/public/images/icons/icon3.png"
              key={1000}
            />
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <WhyChooseUsComponent
              title="امکان خرید حضوری"
              description="مشتری گرامی جهت خرید حضوری می‌توانید به آدرس مندرج در پایین سایت مراجعه نمایید."
              image="/public/images/icons/icon4.png"
              key={1000}
            />
          </div>
        </div>
      </div>

      {/* Most Sells */}
      <div className="container mt-5">
        <div className="row">
          <div className="col-12">
            <SliderGreyCardComponent
              products={MostSellsProducts}
              sectionTitle="پرفروش ترین محصولات"
              link="#"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
