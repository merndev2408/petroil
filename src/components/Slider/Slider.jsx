import sliderFour from "../../assets/sliderFour.png";
import sliderOne from "../../assets/sliderOne.png";
import sliderThree from "../../assets/sliderThree.png";
import sliderTwo from "../../assets/sliderTwo.png";
import Flex from "../Layouts/Flex";
const Slider = () => {
  return (
    <Flex className="justify-between">
      <img className="w-[24%]" src={sliderOne} alt="" />
      <img className="w-[24%]" src={sliderTwo} alt="" />
      <img className="w-[24%]" src={sliderThree} alt="" />
      <img className="w-[24%]" src={sliderFour} alt="" />
    </Flex>
  );
};

export default Slider;
