import ServiceCard from "./home components/ServiceCard";

const services = [
  {
    id: 1,
    logo: "/assets/icons/electric.svg",
    title: "الكهرباء والإنارة",
    overview: "تمديدات القواطع، تركيب الإنارات والأفياش الذكية",
    count: 380,
  },
  {
    id: 2,
    logo: "/assets/icons/electric.svg",
    title: "نجارة",
    overview: "تركيب الاخشاب و الابواب",
    count: 350,
  },
  {
    id: 3,
    logo: "/assets/icons/electric.svg",
    title: "سباكة",
    overview: "تركيب احواض",
    count: 350,
  },
  {
    id: 4,
    logo: "/assets/icons/electric.svg",
    title: "الومنتال",
    overview: "تركيب الاخشاب و الابواب",
    count: 300,
  },
];

const ServicesSection = () => {
  return (
    <div className="p-12 bg-[#F7F9FC] w-full">
      <p className="font-bold text-[14px] text-[#006591]">التصنيفات المعتمدة</p>
      <h1 className="text-[#111C2D] font-bold text-3xl">تصفح الخدمات حسب التخصص</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center w-full mx-auto p-4">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            logo={service.logo}
            title={service.title}
            overview={service.overview}
            count={service.count}
          />
        ))}
      </div>
    </div>
  );
};
export default ServicesSection;
