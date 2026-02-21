import Image from "next/image";

const Herop = () => {
  return (
    <section className="relative w-full h-[60vh] sm:h-[70vh] overflow-hidden">
      {/* Background Images */}
      <div className="absolute inset-0 grid grid-cols-2">
        {/* Image 1 */}
        <div className="relative">
          <Image
            src="/hero67.jpg"
            alt="Fresh meat products"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Image 2 */}
        <div className="relative">
          <Image
            src="/heroi3.jpeg"
            alt="Quality meat display"
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <div className="text-center text-white max-w-2xl space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            Our Products
          </h1>

          <p className="text-sm sm:text-base text-gray-200">
            Discover fresh, hygienic, and high-quality meat carefully prepared
            to bring the best taste to your kitchen.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Herop;