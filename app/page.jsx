import Image from "next/image";
import Navbar from "./components/Navbar";
import HomeScreen from "./components/Homepage/HomeScreen";

export default function Home() {
  return (
    <div className="bg-white h-screen w-full">
      <Navbar />
      <HomeScreen />
    </div>
  );
}
