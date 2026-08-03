import api from "./api";

export async function sendMessage(message) {

    const response = await api.post(
        "/chatbot/chat",
        {
            message,
        }
    );

    return response.data;
}