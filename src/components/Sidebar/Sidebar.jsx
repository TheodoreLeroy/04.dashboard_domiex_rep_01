import user from "../../assets/images/user-17.png";
import { AiOutlineDashboard } from "react-icons/ai";
function Sidebar() {
    return (
        <div
            id="sidebar_container"
            className="fixed top-[75px] w-[250px] h-full"
        >
            <aside
                id="sidebar"
                className="h-full bg-[#0f172b] flex flex-col pl-[16px]"
            >
                <div
                    id="account-container"
                    className="flex h-[60px] items-center py-2 gap-2"
                >
                    <img
                        src={user}
                        alt="account-img"
                        className="h-full rounded-sm"
                    />
                    <div id="account-info" className="flex flex-col h-full">
                        <p className="font-bold text-[#2d8efc] grow-1">
                            Sophia Mia
                        </p>
                        <p className="h-fit text-gray-500 grow-1">ID: 150001</p>
                    </div>
                </div>
                <div id="menu__container" className="h-screen">
                    <ul>
                        <li>
                            <p>Dashboards</p>
                            <ul>
                                <li className="inline">
                                    <AiOutlineDashboard className="inline"/>
                                    Dashboards
                                </li>
                                <li>Landing Page</li>
                            </ul>
                        </li>
                        <li>
                            <p>Apps</p>
                            <ul>
                                <li>Chat</li>
                                <li>Calendar</li>
                                <li>Email</li>
                                <li>eCommerce</li>
                                <li>POS</li>
                            </ul>
                        </li>
                        <li>
                            <p>Pages</p>
                        </li>
                    </ul>
                </div>
            </aside>
        </div>
    );
}

export default Sidebar;
