import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";


import { clearGallery, hideLoader, showLoader, createGallery } from "./js/render-functions";
import { getImagesByQuery } from "./js/pixabay-api";

const form = document.querySelector(".form");
const input = document.querySelector("input");

form.addEventListener("submit", event => {
    event.preventDefault();

    const query = input.value.trim();

    if (query === "") {
            iziToast.show({
                message: 'Please enter a search query.'
            });
            return;
        } 
            clearGallery();

            showLoader();

            getImagesByQuery(query)
            .then(data => {
                if (data.hits.length === 0) {
                    iziToast.show({
                        message: 'Sorry, there are no images matching your search query. Please try again!'
                    });
                    return;
                }
                    createGallery(data.hits);
                    form.reset();
            })
            .catch(() =>{
                iziToast.show({
                        message: 'Something went wrong. Please try again later.'
                    });
            })
            .finally(() => {
                hideLoader();
            })
})