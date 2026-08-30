interface MediaSpanProps {
    mediaType: string | null;
}


export default function MediaSpan({ mediaType }: MediaSpanProps) {
    return (
        <>
            { mediaType === "series" ?  (
                    <>
                        <div className="ssn">
                            <label htmlFor="ssn">Season</label><br></br>
                            <input type="number" defaultValue={1} id="ssn" name="ssn"></input>
                        </div>
                        <div className="episodes">
                            <label htmlFor="episodes">Episodes</label><br></br>
                            <input type="number" defaultValue={12} id="episodes" name="episodes"></input>
                        </div>
                    </>
                    
                ) : (
                    <>
                        <label htmlFor="duration">Duration</label><br></br>
                        <input type="number" defaultValue={0} id="duration" name="duration" placeholder="e.g. 120"></input>
                    </>
                )
            }
        
        
            
        </>
    )
}