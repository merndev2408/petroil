import Container from "../Layouts/Container";

const Banner = () => {
  return (
    <div
      className="z-[1] relative bg-[url(./assets/banner.png)] bg-no-repeat bg-cover bg-center py-[70px]
    md:py-[257px]"
    >
      <div className="z-[-1] absolute top-0 left-0 w-full h-full bg-black/60">
        {" "}
      </div>
      <Container>
        <h1 className="md:w-[842px] font-primary text-[26px] md:text-[64px] font-bold text-white hover:text-green-500 ">
          We exist since 1975 on the oil and gas industry.{" "}
        </h1>
        <button className="hover:bg-transparent hover:border border border-[#F40404] py-2 md:py-[13px] px-4 md:px-[40px] bg-[#F40404] text-white font-semibold mt-[31px] transition duration-500 ease-in-out ">
          LEARN MORE
        </button>
      </Container>
    </div>
  );
};

export default Banner;
