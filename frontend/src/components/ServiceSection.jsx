import ServiceCard from "./home components/ServiceCard";
import categories from "../data/category";

const ServicesSection = () => {
  return (
    <div className="p-12 bg-[#F7F9FC] w-full">
      <p className="font-bold text-[14px] text-[#006591]">التصنيفات المعتمدة</p>
      <h1 className="text-[#111C2D] font-bold text-3xl">تصفح الخدمات حسب التخصص</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center w-full mx-auto p-4">
        {categories.map((service) => (
          <ServiceCard
            key={service.id}
            logo={service.icon}
            title={service.title}
            overview={service.description}
            count={service.professionsCount}
          />
        ))}
      </div>
    </div>
  );
};
export default ServicesSection;
