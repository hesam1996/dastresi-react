import { CiMenuBurger } from "react-icons/ci";
import HeaderSearchComponent from "./HeaderSearchComponent";
import { FaCartShopping } from "react-icons/fa6";
import { BiX } from "react-icons/bi";
import { useState } from "react";

const HeaderComponent = () => {
  const [showMobileMenu, setShowMobileMenu] = useState<boolean>(false);

  function changeShowMobileMenu() {
    setShowMobileMenu(!showMobileMenu);
  }
  return (
    <header className="bg-white my_shadow">
      <div className="container d-none d-lg-block">
        <div className="row">
          <div className="col-12">
            <div className="header_top d-flex justify-content-between align-items-center">
              <div className="d-flex gap-4 align-items-center">
                <img className="mw-100px" src="/images/logo/logo.png" alt="" />

                <HeaderSearchComponent></HeaderSearchComponent>

                <ul className="d-xl-flex gap-4 d-lg-none">
                  <li>
                    <a href="#">باشگاه مشتریان</a>
                  </li>
                  <li>
                    <a href="#">بلاگ</a>
                  </li>
                  <li>
                    <a href="#">ارتباط با ما</a>
                  </li>
                  <li>
                    <a href="#">درباره ما</a>
                  </li>
                </ul>
              </div>

              <div className="d-flex gap-4 align-items-center">
                <a
                  href="#"
                  className="d-flex bg-grey btn btn-sm my_shadow px-3 position-relative top_cart"
                >
                  <FaCartShopping className="text-secondary" size={20} />
                  <span className="position-absolute fs-5 bg-secondary text-white">
                    0
                  </span>
                </a>

                <a href="#" className="btn btn-sm btn-primary">
                  ورود و ثبت نام
                </a>
              </div>
            </div>

            <div className="header_bottom">
              <ul className="d-flex justify-content-between mt-4">
                <li className="active_menu">
                  <a href="#">خانه</a>
                </li>

                <li>
                  <a href="#">لوازم جانبی موبایل و کامپیوتر</a>
                </li>

                <li>
                  <a href="#">کابل - مبدل- رابط</a>
                </li>

                <li>
                  <a href="#">لوازم تولید محتوا</a>
                </li>

                <li>
                  <a href="#">لوازم شبکه</a>
                </li>

                <li>
                  <a href="#">کنسول بازی و لوازم جانبی</a>
                </li>

                <li>
                  <a href="#">لوازم خانگی و شخصی</a>
                </li>

                <li>
                  <a href="#">برندها</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="container d-lg-none">
        <div className="row">
          <div className="col-12 mb-4">
            <CiMenuBurger
              onClick={changeShowMobileMenu}
              size={25}
              className="cursorPointer"
            ></CiMenuBurger>
          </div>
        </div>

        {showMobileMenu && (
          <div className="mobile_menu">
            <ul>
              <li>
                <BiX
                  onClick={changeShowMobileMenu}
                  color="#fff"
                  size={100}
                  className="close_icon cursorPointer"
                ></BiX>
                <img
                  src="/public/images/logo/logo.png"
                  className="mw-100 mb-5"
                />
              </li>
              <li>
                <div>
                  <ul className="d-flex justify-content-between mb-4">
                    <li>
                      <a className="text-gray" href="#">
                        خانه
                      </a>
                    </li>
                    <li>
                      <a className="text-gray" href="#">
                        درباره ما
                      </a>
                    </li>
                    <li>
                      <a className="text-gray" href="#">
                        تماس با ما
                      </a>
                    </li>
                    <li>
                      <a className="text-gray" href="#">
                        بلاگ
                      </a>
                    </li>
                  </ul>
                </div>
              </li>

              <li>
                <a className="py-2 text-black d-block" href="#">
                  لوازم جانبی موبایل
                </a>
              </li>

              <li>
                <a className="py-2 text-black d-block" href="#">
                  کابل مبدل و رابط
                </a>
              </li>

              <li>
                <a className="py-2 text-black d-block" href="#">
                  لوازم تولید محتوا
                </a>
              </li>

              <li>
                <a className="py-2 text-black d-block" href="#">
                  لوازم شبکه
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default HeaderComponent;
