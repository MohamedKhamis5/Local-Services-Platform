import Banner from "../components/home components/Banner";
import ServicesSection from "../components/ServiceSection";
import HowWorks from "../components/home components/HowWorks";
import TopRatedPros from "../components/home components/TopRatedPros";
import GuaranteeSection from "../components/home components/GuaranteeSection";
import JoinProBanner from "../components/home components/JoinProBanner";
import { useApi } from "../lib/useApi";


function Home({ user }) {

  const { data: stats, loading } = useApi("/api/stats/public");

  return (
    <div dir="rtl" className="flex flex-col items-center">
      <Banner stats={stats} loading={loading} />
      <ServicesSection counts={stats?.categoryCounts} loading={loading} />
      <HowWorks />
      <TopRatedPros />
      <GuaranteeSection />
      <JoinProBanner user={user} />
    </div>);

}

export default Home;