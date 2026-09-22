import { useState } from "react";

import Header from "../../components/Header/Header";
import Nav from "../../components/Nav/Nav";
import { useParams } from "react-router-dom";
import PosterCard from "../../components/PosterCard/PosterCard";
import "./MediaPage.css"
import Sidebar from "../../components/Sidebar/Sidebar";
// import "../../components/Sidebar/Sidebar.css"

interface MediaProps {
    changeTheme: React.MouseEventHandler<HTMLButtonElement>

}

export default function MediaPage({ changeTheme }: MediaProps) {
    const [openSidebar, setOpenSideBar] = useState<boolean>(false);
    const [content, setContent] = useState<string>("all");
    const [media, setMedia] = useState<string>("All");
    const { status } = useParams();

    

    function handleContent(event: React.MouseEvent<HTMLButtonElement>) {
        const contentType = event.currentTarget.dataset.content;
        if (contentType) {
            setContent(contentType);
        }
    }

    function handleMediaType(event: React.ChangeEvent<HTMLSelectElement>) {
        setMedia(event.target.value);
    }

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
                    changeTheme={changeTheme}
                />
            </div>
            
            <div className="main-page">
                
                    
                <Header
                    status={status}
                    media={media}
                    handleSidebarClick={handleSidebarClick}
                    handleMediaType={handleMediaType}
                />

                <Nav content={content} handleContent={handleContent} />
                <PosterCard status={status} content={content} media={media}/>
                
            </div>
        </div>
    );
}
