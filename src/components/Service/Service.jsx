import BackgroundImage from "../Layouts/BackgroundImage";
import BackgroundOverlay from "../Layouts/BackgroundOverlay";

const Service = () => {
  return (
    <div className="pt-[28px] font-primary">
      <div className="flex items-center">
        <div className="w-[50%]">
          <div className="flex justify-end mr-[60px]">
            <div className="w-[509px]">
              <h3 className="font-bold text-[64px]">Our Services</h3>
              <p className="w-[405px] font-medium">
                It is a long established fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
              </p>
            </div>
          </div>
        </div>
        <div className="w-[50%]">
          <BackgroundImage className="bg-[url(./assets/service.png)]">
            <BackgroundOverlay />
            <div className="ml-[116px]">
              <h1 className=" font-primary text-[36px] font-bold text-white">
                Modern natural oil and gas refineries.
              </h1>
              <button className="py-[13px] px-[30px] bg-[#F40404] text-white font-semibold mt-[31px]">
                LEARN MORE
              </button>
            </div>
          </BackgroundImage>
        </div>
      </div>
      <div className="flex">
        <div className="w-[50%]">
          <BackgroundImage className="bg-[url(./assets/service1.png)]">
            <BackgroundOverlay />
            <div className="ml-[116px]">
              <h1 className=" font-primary text-[36px] font-bold text-white">
                Modern natural oil and gas refineries.
              </h1>
              <button className="py-[13px] px-[30px] bg-[#F40404] text-white font-semibold mt-[31px]">
                LEARN MORE
              </button>
            </div>
          </BackgroundImage>
        </div>
        <div className="w-[50%]">
          <BackgroundImage>
            <BackgroundOverlay />
            <div className="ml-[116px]">
              <h1 className=" font-primary text-[36px] font-bold text-white">
                Modern natural oil and gas refineries.
              </h1>
              <button className="py-[13px] px-[30px] bg-[#F40404] text-white font-semibold mt-[31px]">
                LEARN MORE
              </button>
            </div>
          </BackgroundImage>
        </div>
      </div>
    </div>
  );
};
export default Service;
