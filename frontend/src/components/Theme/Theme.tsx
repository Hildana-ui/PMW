import "./Theme.css"


interface ThemeProps {
    changeTheme: React.MouseEventHandler<HTMLButtonElement>;
}

export default function Theme({ changeTheme }: ThemeProps) {
    return (
        <>
            <button className="ethereal-glow" onClick={changeTheme}>
                Ethereal Glow
            </button>
            <button className="y2k-cybergirly" onClick={changeTheme}>
                Y2K Cyber Girly
            </button>
            <button className="pastel-royalty" onClick={changeTheme}>
                Pastel Royalty
            </button>
            <button className="barbie-core-brights" onClick={changeTheme}>
                Barbie Core Brights
            </button>
            <button className="malibu-escape" onClick={changeTheme}>
                Malibu Escape
            </button>
        </>
    );
}