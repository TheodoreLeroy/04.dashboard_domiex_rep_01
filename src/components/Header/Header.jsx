import mainLogo from "../../assets/images/main-logo.png";
import logo_white from "../../assets/images/logo-white.png";
import { GoSidebarExpand } from "react-icons/go";
import { IoMdSearch } from "react-icons/io";
import { HiOutlineCog6Tooth } from "react-icons/hi2";
import { MdOutlineLightMode } from "react-icons/md";
import { GrAppsRounded } from "react-icons/gr";
import { FaDropbox } from "react-icons/fa";
import { LuBellRing } from "react-icons/lu";
import { FaCalendarAlt } from "react-icons/fa";
function HeaderBrand() {
    return (
        <div
            id="header-brand"
            className=" w-[250px] flex h-full items-center pl-[16px]"
        >
            <img src={logo_white} alt="brand" className="h-6" />
            <button className="text-gray-500 pl-3">
                <GoSidebarExpand />
            </button>
        </div>
    );
}

function SearchBar() {
    return (
        <div id="search-bar" className="flex h-full w-fit overflow-x-hidden">
            <form
                action="index.html"
                className="flex h-full w-full items-center"
            >
                <IoMdSearch className="text-[20px] text-gray-400" />
                <input
                    type="text"
                    placeholder="Search for Domiex"
                    className="text-gray-600"
                />
            </form>
        </div>
    );
}

function HeaderWidget() {
    return (
        <div id="header-widgets" className="flex items-center gap-5">
            <div className="left">
                <ul className="flex text-[24px] h-fit text-gray-500 gap-5">
                    <li>
                        <HiOutlineCog6Tooth />
                    </li>
                    <li>
                        <MdOutlineLightMode />
                    </li>
                    <li>
                        <GrAppsRounded />
                    </li>
                    <li>
                        <FaDropbox />
                    </li>
                    <li>
                        <LuBellRing />
                    </li>
                </ul>
            </div>
            <div className="right flex w-full items-center gap-2">
                <div
                    id="change-language"
                    className="border-1 rounded-md overflow-hidden"
                >
                    <img
                        src="https://flagcdn.com/w40/us.png"
                        alt="img"
                        className="w-8 h-8"
                    />
                </div>
                <div
                    id="schedule"
                    className="w-fit h-fit border-1 py-2 px-1 rounded-sm
                    text-gray-500 flex gap-1"
                >
                    <FaCalendarAlt />
                    <p>Schedule</p>
                </div>
            </div>
        </div>
    );
}

function Header() {
    return (
        <div
            id="header"
            className="flex fixed w-full h-[75px] bg-[#0f172b] justify-between"
        >
            <HeaderBrand />
            <SearchBar />
            <HeaderWidget />
        </div>
    );
}

export default Header;
