import { getCollections } from "../api/index";
import DesktopNavbarClient from "./DesktopNavbarClient";
import MobileNavbarClient from "./MobileNavbarClient";

const Navbar = async () => {
  const collections = await getCollections();
  return (
    <>
      <div className="hidden md:block">
        <DesktopNavbarClient collections={collections} />
      </div>
      <div className="block md:hidden">
        <MobileNavbarClient collections={collections} />
      </div>
    </>
  );
};

export default Navbar;
