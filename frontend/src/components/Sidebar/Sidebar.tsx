import { Link } from "react-router-dom";
import Theme from "../Theme/Theme";
import "./Sidebar.css"
import type React from "react";

interface SidebarProps {
    isOpen: boolean;
    handleSidebarClick: React.MouseEventHandler<HTMLDivElement>;
    closeSidebar: () => void;
}

export default function Sidebar({isOpen, handleSidebarClick, closeSidebar}:  SidebarProps) {


    return (
        <>
            {isOpen && (
                <>
                    <div className="sidebar-backdrop" onClick={closeSidebar} />
                    <aside className="sidebar" onClick={(event) => event.stopPropagation()}>
                        <div className="title" onClick={handleSidebarClick}>My Watchlist<i className="bi bi-stars"></i></div>
                        <div className="watch-list">
                            <button className="all-items-btn"> <Link to="/" onClick={closeSidebar}>All items</Link> </button>
                            <button className="watching-btn"> <Link to="/watching" onClick={closeSidebar}>Currently Watching</Link> </button>
                            <button className="to-watch-btn"> <Link to="/to-watch" onClick={closeSidebar}>To Watch</Link> </button>
                            <button className="watched-btn"> <Link to="/watched" onClick={closeSidebar}>Completed</Link> </button>
                            <button className="dropped-btn"> <Link to="/dropped" onClick={closeSidebar}>Dropped</Link> </button>                    
                        </div>
                        <div className="theme">
                            <span>Theme</span>
                            <Theme />
                        </div>
                    </aside>
                </>
            )}
            
        </>
    )
}
