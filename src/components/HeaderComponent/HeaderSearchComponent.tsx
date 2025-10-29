import { CiSearch } from "react-icons/ci";

const HeaderSearchComponent = () => {
  return (
    <>
      <div className="header_search position-relative br-10px">
        <CiSearch className="position-absolute m-auto top-0 bottom-0" />

        <input
          type="text"
          className="form-control border-0 my_shadow py-2 ps-3 pe-5"
          placeholder="جستجوی محصولات"
        />
      </div>
    </>
  );
};

export default HeaderSearchComponent;
