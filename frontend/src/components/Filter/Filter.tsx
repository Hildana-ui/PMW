import React, { useEffect, useState } from "react";
import AddFilter from "./AddFilter";
import "./Filter.css";


interface FilterProps {
    resetCancel: number,
    handleSetFiler: (group:string, value:string) => void
}


export default function Filter({resetCancel, handleSetFiler}:FilterProps) {

    useEffect(() => {
        setActiveBtns({})
    }, [resetCancel]);


    const [activeBtns, setActiveBtns] = useState<Record<string, string | null>>({})
    const [openDropDown, setOpenDropDown] = useState<string |null>(null);
    
    const [genreList, setGenreList] = useState<string[]>([]);
    const [toneList, setToneList] = useState<string[]>([]);



    function handleDropDownClick(event: React.MouseEvent<HTMLButtonElement>) {
        const element = event.currentTarget;

        const filterType = element.getAttribute("id");

        if(!filterType) return;

        setOpenDropDown((prev) => prev === filterType ? null : filterType)
    }

    function handleAddFilter(value:string, filter:string |null) {
        if (!value) return;


        if(!filter) return;

        if (filter === "genre") {
            setGenreList([...genreList, value])
        } else if (filter === "tone") {
            setToneList([...toneList, value])
        } else {
            return;
        }
        
        
    }


    function handleFilterClick(event: React.MouseEvent<HTMLSpanElement>) {
        const element = event.currentTarget;

        const value = element.getAttribute("aria-valuetext");
        if (!value) return;

        const group = String(element.getAttribute("data-group"));        

        setActiveBtns((prevStates) => {
            const isAlreadyActive = prevStates[value] === value;

            return {
                ...prevStates,
                [value]: isAlreadyActive ? null : value
            }
        })

        if (value !== null){handleSetFiler(group, value)}
    }

    return (
        <>
            <div className="filter-container">
                <div className="filter-title">Filter by Genre and Tone</div>
                <div className="filter-options">
                    <div className="genre-filter">
                        <div className="genre">Genres</div><br></br>
                        <div className="genre-lists">
                            <span role="button" className="genre-list" tabIndex={0} aria-valuetext="romance" data-group="genreFormat" aria-pressed={ activeBtns["romance"] === "romance"  } onClick={handleFilterClick}>Romance</span>
                            <span  role="button" className="genre-list" tabIndex={0} aria-valuetext="action" data-group="genreFormat" aria-pressed={ activeBtns["action"] === "action" } onClick={handleFilterClick}>Action</span>
                            <span  role="button" className="genre-list" tabIndex={0} aria-valuetext="revenge" data-group="genreFormat" aria-pressed={ activeBtns["revenge"] === "revenge"  } onClick={handleFilterClick}>Revenge</span>
                            <span  role="button" className="genre-list" tabIndex={0} aria-valuetext="adventure" data-group="genreFormat" aria-pressed={ activeBtns["adventure"] === "adventure" } onClick={handleFilterClick}>Adventure</span>
                            <span  role="button" className="genre-list" tabIndex={0} aria-valuetext="slf" data-group="genreFormat" aria-pressed={ activeBtns["slf"] === "slf" } onClick={handleFilterClick}>Slice of life</span>
                            {genreList?.map((genre, index) => (
                                <span  role="button" key={index} className="genre-list" tabIndex={0} aria-valuetext={genre.toLowerCase()} data-group="genreFormat" aria-pressed={ activeBtns[genre.toLowerCase()] === genre.toLowerCase() } onClick={handleFilterClick}>{genre}</span>
                            ))}

                            <button className={openDropDown === "genre" ? "hidden" : "visible"} type="button" id="genre" onClick={handleDropDownClick}>+</button> 
                        </div>
                            {openDropDown === "genre" && <AddFilter resetCancel={resetCancel} handleAddFilter={handleAddFilter} filter={openDropDown} />}

                        
                    </div>

                    <div className="tone-filter">
                        <div className="tone">Tones</div><br></br>
                        <div className="tone-lists">
                            <span  role="button" className="tone-list" tabIndex={0} aria-valuetext="happy" data-group="toneFormat" aria-pressed={ activeBtns["happy"] === "happy" } onClick={handleFilterClick}>happy</span>
                            <span  role="button" className="tone-list" tabIndex={0} aria-valuetext="nostalgic" data-group="toneFormat" aria-pressed={ activeBtns["nostalgic"] === "nostalgic" } onClick={handleFilterClick}>nostalgic</span>
                            <span  role="button" className="tone-list" tabIndex={0} aria-valuetext="scary" data-group="toneFormat" aria-pressed={ activeBtns["scary"] === "scary" } onClick={handleFilterClick}>scary</span>
                            <span  role="button" className="tone-list" tabIndex={0} aria-valuetext="lonely" data-group="toneFormat" aria-pressed={ activeBtns["lonely"] === "lonely" } onClick={handleFilterClick}>lonely</span>
                            <span  role="button" className="tone-list" tabIndex={0} aria-valuetext="sad" data-group="toneFormat" aria-pressed={ activeBtns["sad"] === "sad" } onClick={handleFilterClick}>sad</span>
                            <span  role="button" className="tone-list" tabIndex={0} aria-valuetext="chaotic" data-group="toneFormat" aria-pressed={ activeBtns["chaotic"] === "chaotic" } onClick={handleFilterClick}>chaotic</span>
                            {toneList?.map((tone, index) => (
                                <span role="button" key={index} className="tone-list" tabIndex={0} aria-valuetext={tone.toLowerCase()} data-group="toneFormat" aria-pressed={ activeBtns[tone.toLowerCase()] === tone.toLowerCase() } onClick={handleFilterClick}>{tone}</span>
                            ))}

                            <button className={openDropDown === "tone" ? "hidden" : "visible"} type="button" id="tone" onClick={handleDropDownClick}>+</button>
                            
                        </div>
                        {openDropDown === "tone" && <AddFilter resetCancel={resetCancel} handleAddFilter={handleAddFilter} filter={openDropDown} />}
                        
                    </div>
                </div>
            </div>
        </>
    );
}

