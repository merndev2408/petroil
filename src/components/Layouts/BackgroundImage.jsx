const BackgroundImage = ({children,className}) => {
  return (
    <div className={` ${className} bg-[url(./assets/service.png)] z-[1] relative bg-no-repeat bg-cover bg-center pt-[147px] pb-[139px]`}>{children}</div>
  );
}
export default BackgroundImage