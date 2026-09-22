import { useEffect } from "react";
import "./Status.css";



interface StatusProps {
    handleBtnClick: (event:React.MouseEvent<HTMLSpanElement> ) => void;
    handleSetStatus: () => void,
    activeValueText: {
        statusFormat?: string | null
    };
}

export default function Status({  handleBtnClick,activeValueText, handleSetStatus }: StatusProps) {
    useEffect(() => {
        handleSetStatus();

    }, [activeValueText])

    return (
        <>

            <div className="status-container">
                <div className="label">Watchlist Status</div>
                <div className="status">
                    <span role="button" tabIndex={0} data-group="statusFormat"
                    aria-valuetext="watching" 
                    aria-pressed={ activeValueText["statusFormat"] === "watching" } 
                    onClick={handleBtnClick} className={activeValueText["statusFormat"] === "watching" ? "green" : ""}>Watching</span>

                    <span role="button" tabIndex={0} 
                    aria-valuetext="watched" data-group="statusFormat"
                    aria-pressed={ activeValueText["statusFormat"] === "watched" } 
                    onClick={handleBtnClick} className={ activeValueText["statusFormat"] === "watched" ? "purple" : ""}>Watched</span>

                    <span role="button" tabIndex={0} data-group="statusFormat"
                        aria-valuetext="to-watch" 
                        aria-pressed={ activeValueText["statusFormat"] === "to-watch" }
                        onClick={handleBtnClick} className={activeValueText["statusFormat"] === "to-watch" ? "blue" : ""}>To Watch</span>

                    <span role="button" tabIndex={0} data-group="statusFormat"
                        aria-valuetext="dropped" 
                        aria-pressed={ activeValueText["statusFormat"] === "dropped" }
                        onClick={handleBtnClick} className={activeValueText["statusFormat"] === "dropped" ? "red" : ""}>Dropped</span>
                </div>

            </div>
        </>
    )
}