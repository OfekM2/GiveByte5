// Fetches search results from the server
export const fetchSearchResults = async (query) => {
    if (!query.trim()) {
        return { restaurants: [], products: [] };
    }
    
    try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/api/search/${query}`);
        if (response.ok) {
            return await response.json();
        }
        throw new Error("Network response was not ok");
    } catch (error) {
        console.error("Search failed:", error);
        return { restaurants: [], products: [] }; 
    }
};