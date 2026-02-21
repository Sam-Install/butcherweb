import Link from "next/link";
import { TbMeat } from "react-icons/tb";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-16 px-4 sm:px-8 md:px-16 lg:px-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
    
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-2xl font-bold text-red-600">
            <TbMeat className="text-3xl" />
            <span>Mount Kenya Butchery</span>
          </div>
          <p className="text-sm leading-relaxed">
            Mount Kenya Butchery has been serving the community with fresh, high-quality meat for years. 
            We are committed to sourcing the best products, maintaining hygienic standards, and providing 
            excellent customer service. Whether you’re cooking for your family or running a business, 
            we ensure every cut is fresh, tender, and full of flavor. Our mission is to combine quality, 
            affordability, and trust so our customers can enjoy top-notch meat every day. Experience the 
            difference with Mount Kenya Butchery today.
          </p>
        </div>

        
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="hover:text-red-600 transition">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-red-600 transition">
                About
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-red-600 transition">
                Products
              </Link>
            </li>
          </ul>
        </div>

        
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">Contact Us</h3>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-600 text-white">
              <FaPhoneAlt />
            </div>
            <p>0757 854 308</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-600 text-white">
              <FaEnvelope />
            </div>
            <p>itmaingisam23@gmail.com</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-red-600 text-white">
              <FaMapMarkerAlt />
            </div>
            <p>South Coast, Kenya</p>
          </div>
        </div>
      </div>

      
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Mount Kenya Butchery. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
