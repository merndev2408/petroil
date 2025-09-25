import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaTwitter,
} from "react-icons/fa";
import { IoMailUnreadOutline } from "react-icons/io5";
import Container from "../Layouts/Container";

const Header = () => {
  return (
    <div className="bg-[#282828] border-b-2 border-[#FFB800]">
      <Container>
        <div className=" font-primary py-[15px] text-white">
          <div className="flex md:justify-between items-center">
            <div className="md:flex space-x-[49px]">
              <div className="flex items-center space-x-[5px]">
                <IoMailUnreadOutline size={20} />
                <p className="text-[12px] text-red-500 md:text-amber-300 lg:text-green-500">mail@yourcompany.com</p>
              </div>
              <div
                className="relative after:content-[''] after:absolute after:top-[5px] after:left-[-27px] after:h-[16px] after:w-[2px] after:bg-white
           flex items-center space-x-[5px]"
              >
                <FaPhoneAlt size={18} />
                <p className="text-[12px]">+896 120 5889 (Toll free)</p>
              </div>
            </div>
            <div>
              <div className="flex space-x-[19px]">
                <FaFacebookF size={16} />
                <FaTwitter size={16} />
                <FaLinkedinIn size={16} />
                <FaInstagram size={16} />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};
export default Header;
