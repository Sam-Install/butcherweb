import Image from "next/image";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Abs from "./components/Abs";
import Location from "./components/Location";
import Footer from "./components/Footer";

export default function Home() {
  return (
  <>
  
  <Navbar/>
  <Hero/>
<Features/>
<Abs/>
<Location/>
<Footer/>
  
  </>
  );
}
