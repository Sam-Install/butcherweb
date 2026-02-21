import Image from "next/image";

const products = [
  {
    id: 1,
    name: "Chicken",
    description: "Fresh farm chicken, hygienically prepared and ready for cooking.",
    image: "/chicken.jpeg",
  },
  {
    id: 2,
    name: "Turkey",
    description: "Premium quality turkey cuts perfect for special meals.",
    image: "/turkeys.jpeg",
  },
  {
    id: 3,
    name: "Eggs",
    description: "Farm fresh eggs sourced daily for quality and nutrition.",
    image: "/eggs.jpeg",
  },
  {
    id: 4,
    name: "Beef",
    description: "Tender beef cuts carefully selected for flavor and freshness.",
    image: "/beef.jpeg",
  },
  {
    id: 5,
    name: "Goat",
    description: "Clean and fresh goat meat prepared to high hygiene standards.",
    image: "/goati.jpg",
  },
  {
    id: 6,
    name: "Minced Meat",
    description: "Freshly minced meat perfect for burgers, sauces, and home cooking.",
    image: "/minced.jpeg",
  },
];

const Prods = () => {
  const whatsappLink =
    "https://wa.me/254757854308?text=Hello%20Mount%20Kenya%20Butchery,%20I%20want%20to%20place%20an%20order";

  return (
    <section className="py-20 px-4 sm:px-8 md:px-16 lg:px-24 bg-white">
      {/* Title */}
      <div className="text-center mb-14">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Our Products
        </h1>
        <p className="text-sm text-gray-600 mt-2">
          Fresh, hygienic, and high-quality meat ready for your kitchen.
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {products.map((product) => (
          <div
            key={product.id}
            className="group rounded-2xl overflow-hidden shadow-md border border-gray-100
                       transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
          >
            {/* Image */}
            <div className="relative w-full h-[260px] overflow-hidden">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="p-6 space-y-3 text-center">
              <h2 className="text-lg font-semibold text-gray-900">
                {product.name}
              </h2>

              <p className="text-sm text-gray-600 leading-relaxed">
                {product.description}
              </p>

              {/* WhatsApp Button */}
              <a
                href={whatsappLink}
                target="_blank"
                className="inline-block mt-4 px-6 py-3 rounded-full bg-red-600 text-white text-sm font-medium
                           transition-all duration-300 hover:bg-red-700"
              >
                Place Order
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Prods;