import { useEffect, useState } from "react";

interface AddFilterProps {
    filter: string | null;
    handleAddFilter: (value:string, filter:string | null) => void;
    resetCancel: number;
}

export default function AddFilter({ filter, handleAddFilter, resetCancel }: AddFilterProps) {
    useEffect(() => {
                setValue("");
    }, [resetCancel])

    const [value, setValue]  = useState<string>("");


    return (
        <>
            <div className="add-new-filter">
                { filter === "genre" ? (
                    <>
                        <input type="text" id="genre" name="genre" value={value} onChange={(event) => {setValue(event.target.value)}} required></input>
                    </>
                    
                ) : (
                    <>
                        <input type="text" id="tone" name="tone" value={value} onChange={(event) => {setValue(event.target.value)}} required></input>
                    </>
                )
                }
                <button type="button" className="add-btn" onClick={() => handleAddFilter(value, filter)}>+Add</button>
            </div>
        </>
    )
}