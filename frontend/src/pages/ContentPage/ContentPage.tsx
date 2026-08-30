import ContentDescription from "../../components/ContentDescription/ContentDescription"
import ContentInfo from "../../components/ContentInfo/ContentInfo"
import SeeMore from "../../components/SeeMore/SeeMore"
import StarRating from "../../components/StarRating/StarRating"
import Status from "../../components/Status/Status"
import { useState } from "react"



export default function ContentPage() {
    const [activeValueText, setActiveValueText] = useState<Record<string ,string|null>>({});
    
    
        function handleBtnClick(event : React.MouseEvent<HTMLSpanElement>) {
            const element = event.currentTarget;
    
            const group = element.getAttribute("data-group");
            const valueText = element.getAttribute("aria-valuetext");
    
            if(!valueText || !group) return;
    
            setActiveValueText((prevStates) => {
                const isAlreadyActive = prevStates[group] === valueText;
    
                return {
                    ...prevStates,
                    [group]: isAlreadyActive ? null : valueText
                }
            });
        }

    return (
        <>
            <div className="content-page-container">
                <ContentDescription/>
                <form className="update-content-page-form">
                    <Status handleBtnClick={handleBtnClick} activeValueText={activeValueText} />
                    <StarRating />
                    <div className="media-span-content-page">
                        <div>
                            <span>Season</span>
                            <span>3</span>
                        </div>
                        <div>
                            <span>Episodes</span>
                            <span>24</span>
                        </div>
                    </div>
                </form>
                <SeeMore/>
            </div>
            
        </>
    )
}