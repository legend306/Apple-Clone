import { appleImg, bagImg, searchImg } from "../utils";
import { navLists } from "../constants";

const Navbar = () => {
  return (
    <header className="w-full py-5 px-5 sm:px-10 flex items-center">
      <nav className="w-full screen-max-width flex justify-between items-center">
        <img src={appleImg} width={14} height={18} alt="apple" />

        <div className="flex flex-1 justify-center gap-x-6 max-sm:hidden">
          {navLists.map((nav) => (
            <div
              key={nav}
              className="text-sm text-gray cursor-pointer hover:text-white transition-all"
            >
              {nav}
            </div>
          ))}
        </div>

        <div className="flex items-center max-sm:flex-1 max-sm:justify-end gap-7">
          <img src={searchImg} width={18} height={18} alt="search" />
          <img src={bagImg} width={18} height={18} alt="bag" />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

