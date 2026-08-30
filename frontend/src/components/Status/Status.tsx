interface StatusProps {
    handleBtnClick: (event: React.MouseEvent<HTMLSpanElement>) => void;
    activeValueText: {
        statusFormat?: string | null
    };
}

export default function Status({ handleBtnClick, activeValueText }: StatusProps) {
    return (
        <>
            <div className="status">
                    <span role="button" tabIndex={0} data-group="statusFormat"
                    aria-valuetext="watching" aria-pressed={ activeValueText["statusFormat"] === "watching" } 
                    onClick={handleBtnClick}>Watching</span>

                    <span role="button" tabIndex={0} aria-valuetext="watched" data-group="statusFormat"
                    aria-pressed={ activeValueText["statusFormat"] === "watched" } 
                    onClick={handleBtnClick}>Watched</span>

                    <span role="button" tabIndex={0} data-group="statusFormat"
                        aria-valuetext="to-watch" aria-pressed={ activeValueText["statusFormat"] === "to-watch" }
                        onClick={handleBtnClick}>To Watch</span>

                    <span role="button" tabIndex={0} data-group="statusFormat"
                        aria-valuetext="dropped" aria-pressed={ activeValueText["statusFormat"] === "dropped" }
                        onClick={handleBtnClick}>Dropped</span>

            </div>
        </>
    )
}