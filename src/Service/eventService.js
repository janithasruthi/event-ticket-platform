
import api from "./api";

// Fetch live events from the Express backend
export const getEvents = async (page = 1, limit = 2) => {
    try {
        const response = await api.get(
            `/events?page=${page}&limit=${limit}`
        );

        return response.data;
    } catch (error) {
        console.error("Error fetching events:", error);
        throw error;
    }
};
