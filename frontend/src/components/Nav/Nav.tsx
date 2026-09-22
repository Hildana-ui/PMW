import "./Nav.css";

const CONTENT_FILTERS = [
    { id: "all", label: "All" },
    { id: "Anime", label: "Anime" },
    { id: "Kdrama", label: "Kdrama" },
    { id: "Manga", label: "Manga" },
    { id: "Books", label: "Books" },
    { id: "Western", label: "Western" },
    { id: "Turkish", label: "Turkish" },
    { id: "Asian", label: "Asian" },
] as const;

interface NavProps {
    content: string;
    handleContent: React.MouseEventHandler<HTMLButtonElement>;
}

export default function Nav({ content, handleContent }: NavProps) {
    return (
        <div className="nav">
            {CONTENT_FILTERS.map(({ id, label }) => (
                <button
                    key={id}
                    type="button"
                    data-content={id}
                    className={content === id ? "active" : undefined}
                    onClick={handleContent}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}