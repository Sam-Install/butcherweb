import Image from "next/image";

const Why = () => {
  return (
    <section className="py-20 px-4 sm:px-8 md:px-16 lg:px-24 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
        {/* LEFT: Why we started */}
        <div className="space-y-8">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-widest text-red-600 font-semibold">
              Our Journey
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
              Why We Started
            </h1>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-xl">
              Mount Kenya Butchery was founded with a simple vision — to bring
              fresh, hygienic, and affordable meat closer to our community. We
              built a business focused on trust, freshness, and fair pricing,
              ensuring every customer gets quality they can depend on.
            </p>
          </div>

          {/* Butchery Image (Premium card) */}
          <div className="group relative w-full overflow-hidden rounded-2xl shadow-xl">
            <div className="relative w-full h-[320px] sm:h-[420px]">
              <Image
                src="/meat.jpeg"
                alt="Inside Mount Kenya Butchery"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              {/* Depth overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
            </div>

            {/* Label */}
            <div className="absolute bottom-4 left-4">
              <span className="inline-flex items-center rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-gray-900 shadow">
                Fresh Cuts • Hygienic Handling
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT: CEO */}
        <div className="space-y-8">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-widest text-red-600 font-semibold">
              Leadership
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
              Word From The CEO
            </h1>

            <p className="text-sm sm:text-base text-gray-600 leading-relaxed max-w-xl">
              Our mission is to serve customers with honesty, quality, and
              consistency. We believe great meals start with trusted sourcing
              and careful handling. Thank you for choosing Mount Kenya Butchery
              — your support pushes us to improve every single day.
            </p>
          </div>

          {/* CEO Image (Portrait premium card) */}
          <div className="group relative w-full overflow-hidden rounded-2xl shadow-xl">
            <div className="relative w-full h-[380px] sm:h-[520px]">
              <Image
                src="/ceo.jpeg"
                alt="CEO of Mount Kenya Butchery"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ objectPosition: "50% 20%" }} // keeps face visible
              />
              {/* Depth overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
            </div>

            {/* Label */}
            <div className="absolute bottom-4 left-4">
              <span className="inline-flex items-center rounded-full bg-white/90 px-4 py-2 text-xs font-semibold text-gray-900 shadow">
                Trusted Service • Community First
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Why;