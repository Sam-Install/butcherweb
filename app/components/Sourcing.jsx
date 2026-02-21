import { FaTruck, FaSearch, FaCut, FaBoxOpen } from "react-icons/fa";

const steps = [
  {
    id: 1,
    title: "Sourcing",
    description: "We source from trusted suppliers to ensure quality meat every day.",
    icon: FaTruck,
  },
  {
    id: 2,
    title: "Inspection",
    description: "Each batch is checked for freshness, cleanliness, and proper handling.",
    icon: FaSearch,
  },
  {
    id: 3,
    title: "Preparation",
    description: "We cut and prepare meat hygienically to meet your preferred portions.",
    icon: FaCut,
  },
  {
    id: 4,
    title: "Packaging & Delivery",
    description: "Clean packaging for safe transport — ready for pick-up or delivery.",
    icon: FaBoxOpen,
  },
];

const Sourcing = () => {
  return (
    <section className="py-20 px-4 sm:px-8 md:px-16 lg:px-24 bg-gray-50">
      {/* Title */}
      <div className="text-center mb-14">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Our Process — How We Work
        </h2>
        <p className="text-sm text-gray-600 mt-2">
          Simple, clean, and consistent from sourcing to delivery.
        </p>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <div
              key={step.id}
              className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100
                         transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              {/* Top Row: Number + Icon */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-sm font-bold text-gray-400">
                  0{step.id}
                </span>

                <div
                  className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center
                             transition-all duration-300 group-hover:bg-red-700 group-hover:scale-110"
                >
                  <Icon />
                </div>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
                {step.title}
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Optional bottom line (looks pro) */}
      <div className="mt-12 text-center">
        <p className="text-xs sm:text-sm text-gray-500">
          Hygiene and quality checks happen at every step.
        </p>
      </div>
    </section>
  );
};

export default Sourcing;