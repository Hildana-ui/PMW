const API_BASE = "http://localhost:3000/api";

function normalizeMediaType(media: string): string | undefined {
    if (media === "Movies") return "Movie";
    if (media === "Series") return "Series";
    return undefined;
}

export function buildPostersUrl(
    status: string | undefined,
    content: string,
    media: string
): string {
    const mediaType = normalizeMediaType(media);
    const contentType = content === "all" ? undefined : content.toLowerCase();

    const params = new URLSearchParams();
    if (mediaType) params.set("mediaType", mediaType);
    if (contentType) params.set("contentType", contentType);
    const query = params.toString();

    if (!status) {
        return query ? `${API_BASE}/media?${query}` : `${API_BASE}/media/all`;
    }

    if (!mediaType && !contentType) {
        return `${API_BASE}/media/${status}/all`;
    }

    return `${API_BASE}/media/${status}?${query}`;
}
