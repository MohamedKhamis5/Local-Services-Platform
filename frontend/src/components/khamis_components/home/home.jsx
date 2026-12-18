/*
 * المكون (Component): Home
 * الوصف (Purpose): يجمع أقسام الصفحة الرئيسية وبيانات الإحصاءات العامة عبر useApi.
 * المسؤول (Owner): خميس
 * الصفحة (Page): /
 * نقاط مهمة للشرح (Key Notes): props: Home(user)؛ hooks: useApi؛ API: /api/stats/public؛ مكونات: Banner, ServicesSection, HowWorks, TopRatedPros, GuaranteeSection, JoinProBanner.
 */
import Banner from "./Banner";
import ServicesSection from "./ServiceSection";
import HowWorks from "./HowWorks";
import TopRatedPros from "./TopRatedPros";
import GuaranteeSection from "./GuaranteeSection";
import JoinProBanner from "./JoinProBanner";
import { useApi } from "../../../lib/useApi";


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