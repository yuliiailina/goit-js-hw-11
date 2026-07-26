import axios from "axios";

export function getImagesByQuery(query) {
    return axios.get("https://pixabay.com/api/", {
        params: {
            key: "56863893-0f7e5075e12c7f74733cd9887",
            q: query,
            image_type: "photo",
            orientation: "horizontal",
            safesearch: true
        }
    })
    .then(response => {
        return response.data;
    });
}