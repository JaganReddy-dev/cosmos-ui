import ToogleIconRoundButton from "../Atoms/Navigation/NavDarkModeToggle";
import BrandHeader from "../Atoms/Navigation/NavBrandHeader";
import Button from "../Atoms/Button";
import Link from "../Molecules/Link";

const NavBar = () => {
  return (
    <nav className="sticky top-0 z-20 flex h-14 w-full items-center justify-between gap-8 bg-[#F3F6FF] px-4 py-2 sm:px-6 dark:bg-black">
      <Link to="/">
        <BrandHeader Brand="cosmos ui" />
      </Link>
      <div className="flex items-center gap-3">
        <Link to="/components">
          <Button>Components</Button>
        </Link>
        <Button>About</Button>
        <ToogleIconRoundButton />
      </div>
    </nav>
  );
};

export default NavBar;
