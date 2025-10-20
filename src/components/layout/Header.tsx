import { Link } from "react-router";
import MobileMenu from "./MobileMenu";
import UserArea from "./UserArea";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-card border-b border-border flex items-center justify-between px-4">
      <div className="flex items-center gap-4">
        <MobileMenu />
        <h1 className="text-xl font-bold">
          <Link to="/">Analytics OpenData</Link>
        </h1>
      </div>

      <UserArea />
    </header>
  );
};

export default Header;
