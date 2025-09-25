import Banner from "./components/Banner/Banner";
import Header from "./components/Header/Header";
import Navbar from "./components/Navbar/Navbar";
import Service from "./components/Service/Service";
import ImageSlider from "./components/Slider/ImageSlider";
import Supplier from "./components/Supplier/Supplier";

function App() {
  return (
    <>
      <Header />
      <Navbar />
      <Banner />
      <Supplier />
      {/* <Slider /> */}
      <ImageSlider/>
      <Service />
    </>
  );
}

export default App;
