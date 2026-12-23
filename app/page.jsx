import Image from "next/image";
import DesktopNavbar from "./components/DesktopNavbar";
import HomeScreen from "./components/Homepage/HomeScreen";

export default function Home() {
  return (
    <div className="bg-white h-screen ">
      <DesktopNavbar />
      <HomeScreen/>
    </div>
  );
}
