import React from "react";
import HeroImg from "../../assets/pngwing.png";

const Banner = () => {
  return (
    <div className="bg-[#1313130c] rounded-3xl md:flex flex flex-col-reverse md:flex-row items-center justify-between mt-7 py-9 md:py-20 px-28">
      <div className=" space-y-5 md:text-left text-center">
        <h2 className=" font-bold md:text-[56px] text-[36px] md:text-left text-center ">
          Books to freshen up your bookshelf
        </h2>
        <button onClick={()=> '#/book'} className="btn bg-[#23BE0A] rounded-lg font-bold text-[20px] py-7 text-white px-7 md:text-left text-center">
          View The List
        </button>
      </div>
      <img src={HeroImg} alt="" className="max-md:max-w-[250px]" />
    </div>
  );
};

export default Banner;
