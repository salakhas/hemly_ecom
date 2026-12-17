import { getCollections } from "../api/index";
import DesktopNavbarClient from "./DesktopNavbarClient";

const DesktopNavbar = async () => {
  const collections = await getCollections();
  return <DesktopNavbarClient collections={collections} />;
};

export default DesktopNavbar;
