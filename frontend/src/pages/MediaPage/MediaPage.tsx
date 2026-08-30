import { useState } from "react";

import Header from "../../components/Header/Header";
import Nav from "../../components/Nav/Nav";
import PosterCard from "../../components/PosterCard/PosterCard";
import "./MediaPage.css"
import Sidebar from "../../components/Sidebar/Sidebar";
// import "../../components/Sidebar/Sidebar.css"

interface MediaProps {
    status?: string;

}

export default function MediaPage({ status }: MediaProps) {
    const [openSidebar, setOpenSideBar] = useState<boolean>(false);

    function handleSidebarClick() {

        setOpenSideBar((prev) => !prev);

        
    }

    function closeSidebar() {
        setOpenSideBar(false);
    }

    return (
        <div className="media-page">
            <div className="sidebar-section">
                <Sidebar
                    isOpen={openSidebar}
                    handleSidebarClick={handleSidebarClick}
                    closeSidebar={closeSidebar}
                />
            </div>
            
            <div className="main-page">
                    
                <Header status={status} handleSidebarClick={handleSidebarClick}/>
                
                <Nav/>
                <PosterCard/>
                
            </div>
        </div>
    );
}
