import Image from "next/image";

const Abs = () => {
  return (
    <section className="relative py-24 px-4 sm:px-8 md:px-16 lg:px-24 bg-gray-50">

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-14 items-center">

        {/* Image Side */}
        <div className="w-full lg:w-1/2 relative h-[380px] sm:h-[450px] rounded-2xl overflow-hidden shadow-xl group">
          <Image
            src="/meat.jpeg"
            alt="Fresh quality meat"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
          />

          {/* subtle overlay for depth */}
          <div className="absolute inset-0 bg-black/10" />
        </div>

        {/* Text Side */}
        <div className="w-full lg:w-1/2 space-y-6 text-center lg:text-left">

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
            Quality Meat You Can Trust
          </h1>

          <p className="text-base text-gray-600 leading-relaxed">
            At Mount Kenya Butchery, we are committed to providing fresh,
            hygienic, and affordable meat to our customers. Every cut is
            carefully selected and prepared to meet the highest standards of
            quality and safety.
          </p>

          <p className="text-base text-gray-600 leading-relaxed">
            Whether you are cooking for your family or running a business, we
            ensure consistent freshness, fair pricing, and excellent service
            every day.
          </p>

          {/* CTA Button (Senior touch) */}
          <div className="pt-4">
            <a
              href="/products"
              className="inline-block px-8 py-3 bg-red-600 text-white rounded-md font-semibold shadow-lg hover:bg-red-700 hover:scale-105 transition-all duration-300"
            >
              View Our Products
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Abs;