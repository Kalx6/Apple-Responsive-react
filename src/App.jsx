import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import Alert from "./components/Alert/Alert";
import FirstSection from "./components/FirstSection/FirstSection";
import SecondSection from "./components/SecondSection/SecondSection";
import ThirdSection from "./components/ThirdSection/ThirdSection";
import FourthSection from "./components/FourthSection/FourthSection";
import FifthSection from "./components/FifthSection/FifthSection";
import SixthSection from "./components/SixthSection/SixthSection";

function App() {
  return (
    <>
      <Header />;
      <Alert />;
      <FirstSection />;
      <SecondSection />;
      <ThirdSection />;
      <FourthSection />;
      <FifthSection />;
      <SixthSection />;
      <Footer />;
    </>
  );
}

export default App;
