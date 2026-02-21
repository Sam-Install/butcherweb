import Image from "next/image";

const Hero2 = () => {
  return (
    <section className="relative w-full h-[70vh] overflow-hidden">
      
      <div className="absolute inset-0 grid grid-cols-2">
        <div className="relative">
          <Image
            src="/hi1.jpeg"   
            alt="Butchery work"
            fill
            priority
            className="object-cover"
          />
        </div>

        <div className="relative">
          <Image
            src="/hi2.jpeg"
            alt="Fresh meat"
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>

      
      <div className="absolute inset-0 bg-black/60" />

    
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <div className="text-center text-white space-y-4 max-w-2xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            About Mount Kenya Butchery
          </h1>

          <p className="text-sm sm:text-base tracking-wide text-gray-200">
            Fresh, Quality, Trusted
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero2;