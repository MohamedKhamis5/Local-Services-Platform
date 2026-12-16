import Banner from "../components/home components/Banner";
import ServicesSection from "../components/ServiceSection";
import HowWorks from "../components/home components/HowWorks";

function Home() {
  return (
    <div className="mb-1 flex flex-col items-center">
      <Banner />
      <ServicesSection />
      <HowWorks />
    </div>
  );
}

export default Home;