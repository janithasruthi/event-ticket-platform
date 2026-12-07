
import api from "./api";
import mockEvents from "./mockEvents";

// Mock API adapter
api.defaults.adapter = async (config) => {
  const url = new URL(config.url, "http://localhost");

  const page = Number(url.searchParams.get("page") || 1);
  const limit = Number(url.searchParams.get("limit") || 2);

  const startIndex = (page - 1) * limit;

  const data = mockEvents.slice(startIndex, startIndex + limit);

  return {
    data: {
      events: data,
      currentPage: page,
      totalPages: Math.ceil(mockEvents.length / limit),
      totalEvents: mockEvents.length,
    },
    status: 200,
    statusText: "OK",
    headers: {},
    config,
  };
};

export const getEvents = async (page = 1, limit = 2) => {
  const response = await api.get(
    `/events?page=${page}&limit=${limit}`
  );

  return response.data;
};
