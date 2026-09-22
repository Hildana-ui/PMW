import "./StarRating.css";
import { useEffect, useState } from "react";

interface StarRatingProps {
    resetCancel: number
    handleSetRating: (starNumber:number) => void;
}


export default function StarRating({ resetCancel, handleSetRating }:StarRatingProps) {

    useEffect(() => {
        if (!(rating === 0)) {
            setRating(0)
        }
    },[resetCancel])


    const totalStars = 5;
    const [hoverOn, setHoverOn] = useState<number>(0);
    const [rating, setRating] = useState<number>(0);

    function handleStarHover(starNumber:number) {

        setHoverOn(starNumber);

    }

    function handleStarClick(starNumber:number) {
        setRating(starNumber);
        handleSetRating(starNumber);
    }

    function handleStarLeave() {
        setHoverOn(0);
    }

    return (
        <>
            <div className="stars"  onMouseLeave={handleStarLeave}>
                {Array.from({ length: totalStars }).map((_, index) => {
                    const starNumber = index +1;
                    const displayedRating = hoverOn > 0 ? hoverOn : rating;
                    return <div key={starNumber} > 
                        <svg className={starNumber <= displayedRating ? "filled" : "empty"} onMouseEnter={() => handleStarHover(starNumber)} onClick={() => handleStarClick(starNumber)} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                            <line x1="50" y1="5" x2="61" y2="38" stroke="grey" />
                            <line x1="61" y1="38" x2="96" y2="38" stroke="grey" />
                            <line x1="96" y1="38" x2="68" y2="58" stroke="grey" />
                            <line x1="68" y1="58" x2="79" y2="92" stroke="grey" />
                            <line x1="79" y1="92" x2="50" y2="72" stroke="grey" />
                            <line x1="50" y1="72" x2="21" y2="92" stroke="grey" /> 
                            
                            <line x1="21" y1="92" x2="32" y2="58" stroke="grey" /> 
                            <line x1="32" y1="58" x2="4" y2="38" stroke="grey" /> 
                            <line x1="4" y1="38" x2="39" y2="38" stroke="grey" /> 
                            <line x1="39" y1="38" x2="50" y2="5" stroke="grey" /> 

                         </svg>
                    </div>
                })}                          
                
            </div>
        </>
    )
}