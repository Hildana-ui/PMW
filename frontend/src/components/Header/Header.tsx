
import { Link } from "react-router-dom";
import 'bootstrap-icons/font/bootstrap-icons.css';
import "./Header.css";



interface HeaderProps {
    status?: string;
    media: string;
    handleSidebarClick: React.MouseEventHandler<HTMLDivElement>;
    handleMediaType: React.ChangeEventHandler<HTMLSelectElement>;
}

export default function Header({
    status,
    media,
    handleSidebarClick,
    handleMediaType,
}: HeaderProps) {

    return (
        <>
            <div className="header">
                <div className="header-left">
                    <div className="header-title" onClick={handleSidebarClick} >My Watchlist<i className="bi bi-stars star-icon"></i></div>
                    <div className="header-status">
                        {status === "watched" && <span>Watched</span> }
                        { status === "watching" && <span>Watching</span> }
                        { status === "to-watch" && <span>To Watch</span>}
                        { status === "dropped" && <span>Dropped</span> }
                    </div>
                </div>


                <div className="header-right">
                    <div className="header-select-dropdown">
                        <select
                            id="dropdown"
                            value={media}
                            onChange={handleMediaType}
                            className={media !== "All" ? "active" : undefined}
                        >
                            <option value="All">All</option>
                            <option value="Movies">Movies</option>
                            <option value="Series">Series</option>
                        </select>
                    </div>
                    <Link to="/add-newlist-form">  <button className="header-search-btn"><i className="bi bi-search"></i></button> </Link>
                    <Link to="/add-content"><button  className="addNew-list"><i className="bi bi-plus-lg"></i></button></Link>
                </div>
            </div>
        </>
    )
}