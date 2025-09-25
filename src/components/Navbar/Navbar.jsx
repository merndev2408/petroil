import { useState } from "react";
import { FaBars } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import logo from "../../assets/logo.png";
import Container from "../Layouts/Container";
const Navbar = () => {
  const [show, setShow] = useState(false)

  const handleClick = () =>{

setShow(!show);
  }

  return (
    <div className="bg-[#F40404] py-[30px]">
      <Container>
        <div className="hidden md:flex justify-between items-center">
          <div>
            <img src={logo} alt="" />
          </div>
          <div>
            <div className=" md:flex items-center space-x-[47px] font-primary font-semibold text-white list-none">
              <li>
                <a href="">Home</a>
              </li>
              <li>
                <a href="">About</a>
              </li>
              <li>
                <a href="">Services</a>
              </li>
              <li>
                <a href="">Gallery</a>
              </li>
              <li>
                <a href="">Blog</a>
              </li>
              <li className="border-2 py-[13px] px-[32px] ">
                <a href="">CONTACT</a>
              </li>
            </div>
          </div>
        </div>

        <div className=" flex items-center justify-between md:hidden">
          <div>
            <img className="w-[150px]" src={logo} alt="" />
          </div>
          <div className="">
            {show ? (
              <div className="absolute top-[160px] right-0 bg-red-500 w-full z-[99999] h-[200px]">
                <div className="font-primary font-semibold text-white list-none">
                  <li>
                    <a href="">Home</a>
                  </li>
                  <li>
                    <a href="">About</a>
                  </li>
                  <li>
                    <a href="">Services</a>
                  </li>
                  <li>
                    <a href="">Gallery</a>
                  </li>
                  <li>
                    <a href="">Blog</a>
                  </li>
                  <li className="mt-5">
                    <a href="" className="border-2 px-[13px] py-3">CONTACT</a>
                  </li>
                </div>
              </div>
            ) : (
              ""
            )}

            {/* <div>
              {show ? (
                <RxCross2 onClick={() => setShow(!show)} />
              ) : (
                <FaBars onClick={() => setShow(!show)} />
              )}
            </div> */}
            {show ? (
              <RxCross2
                onClick={() => setShow(false)}
                className="text-2xl text-white"
              />
            ) : (
              <FaBars
                onClick={() => setShow(true)}
                className="text-2xl text-white"
              />
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};
export default Navbar;
