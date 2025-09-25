import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import sliderFour from "../../assets/sliderFour.png";
import sliderOne from "../../assets/sliderOne.png";
import sliderThree from "../../assets/sliderThree.png";
import sliderTwo from "../../assets/sliderTwo.png";
const ImageSlider = () => {
  var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    // autoplay: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 390,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };
  return (
    <Slider {...settings} className="mx-[-8px]">
      {/* <img className="w-[24%] px-4" src={sliderOne} alt="" />
      <img className="w-[24%] px-4" src={sliderTwo} alt="" />
      <img className="w-[24%] px-4" src={sliderThree} alt="" />
      <img className="w-[24%] px-4" src={sliderFour} alt="" />
      <img className="w-[24%] px-4" src={sliderOne} alt="" />
      <img className="w-[24%] px-4" src={sliderTwo} alt="" /> */}
      <div className="px-2">
        <img className="" src={sliderOne} alt="" />
      </div>
      <div className="px-2">
        <img className="" src={sliderTwo} alt="" />
      </div>
      <div className="px-2">
        <img className="" src={sliderThree} alt="" />
      </div>
      <div className="px-2">
        <img className="" src={sliderFour} alt="" />
      </div>
      <div className="px-2">
        <img className="" src={sliderOne} alt="" />
      </div>
      <div className="px-2">
        <img className="" src={sliderTwo} alt="" />
      </div>
    </Slider>
  );
};
export default ImageSlider;
