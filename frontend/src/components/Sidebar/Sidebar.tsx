
import { Link } from "react-router-dom";
import Theme from "../Theme/Theme";
import "./Sidebar.css"


interface SidebarProps {
    isOpen: boolean;
    handleSidebarClick: React.MouseEventHandler<HTMLDivElement>;
    closeSidebar: () => void;
    changeTheme: React.MouseEventHandler<HTMLButtonElement>
}




export default function Sidebar({isOpen, handleSidebarClick, closeSidebar, changeTheme}:  SidebarProps) {

    return (
        <>
            {isOpen && (
                <>
                    <div className="sidebar-backdrop" onClick={closeSidebar} />
                    <aside className="sidebar" onClick={(event) => event.stopPropagation()}>
                        <div className="title" onClick={handleSidebarClick}>My Watchlist<i className="bi bi-stars star-icon"></i></div>
                        <div className="watch-list">
                            <div>
                                <Link className="watch-list-link" to="/" onClick={closeSidebar}><i className="bi bi-stars star-icon"></i> All Items</Link>
                            </div>
                            <div>
                                 <Link className="watch-list-link" to="/watching" onClick={closeSidebar}><i className="bi bi-play play-icon"></i> Currently Watching</Link>
                            </div>
                             <div>
                                <Link className="watch-list-link" to="/to-watch" onClick={closeSidebar}><i className="bi bi-bookmark bookmark-icon"></i> To Watch</Link> 
                             </div>
                            <div>
                                <Link className="watch-list-link" to="/watched" onClick={closeSidebar}><i className="bi bi-check2 check-icon"></i> Completed</Link>
                            </div>
                            <div> 
                                <Link className="watch-list-link" to="/dropped" onClick={closeSidebar}><i className="bi bi-x-lg dropped-icon"></i> Dropped</Link>
                            </div>
                        </div>
                        <div className="theme">
                            <span>Theme</span>
                            <Theme changeTheme={changeTheme} />
                        </div>
                    </aside>
                </>
            )}
            
        </>
    )
}
