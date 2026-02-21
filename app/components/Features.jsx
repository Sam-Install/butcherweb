import { TbMeat } from "react-icons/tb";
import { FaLeaf, FaMoneyBillWave, FaShieldAlt } from "react-icons/fa";

const features = [
  {
    id: 1,
    title: "Premium Quality",
    description:
      "We carefully select high-grade meat to ensure tenderness, taste, and nutrition in every cut.",
    icon: TbMeat,
  },
  {
    id: 2,
    title: "Always Fresh",
    description:
      "Our meat is freshly sourced daily, handled hygienically, and never stored for long periods.",
    icon: FaLeaf,
  },
  {
    id: 3,
    title: "Pocket Friendly",
    description:
      "Enjoy top-quality meat at fair prices that fit your budget without compromising standards.",
    icon: FaMoneyBillWave,
  },
  {
    id: 4,
    title: "Trusted & Safe",
    description:
      "We follow strict hygiene and safety standards to guarantee clean, healthy meat you can trust.",
    icon: FaShieldAlt,
  },
];

const Features = () => {
  return (
    <section className="py-20 px-4 sm:px-8 md:px-16 lg:px-24 bg-gray-50">
      
      <div className="text-center mb-14">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">
          Why Buy Meat From Us
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Quality, freshness, and value — guaranteed.
        </p>
      </div>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div
              key={feature.id}
              className="group flex flex-col items-center text-center p-6 rounded-xl
                         transition-all duration-300 ease-out
                         hover:-translate-y-2 hover:shadow-xl bg-white"
            >
              
              <div
                className="w-20 h-20 flex items-center justify-center rounded-full
                           bg-red-600 text-white text-3xl mb-4
                           transition-all duration-300
                           group-hover:bg-red-700 group-hover:scale-110"
              >
                <Icon />
              </div>

              <h3
                className="text-lg font-semibold text-gray-800 mb-2
                           transition-colors duration-300
                           group-hover:text-red-600"
              >
                {feature.title}
              </h3>

              <p className="text-sm text-gray-600">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Features;
