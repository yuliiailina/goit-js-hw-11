import SimpleLightbox from "simplelightbox";
import "simplelightbox/dist/simple-lightbox.min.css";

const gallery = document.querySelector(".gallery");
const lightbox = new SimpleLightbox(".gallery a");

export function createGallery(images) {
    const markup = images.map(image => `
    <li class="gallery-item">
    <a class="gallery-link" href="${image.largeImageURL}">
    <img class="gallery-image" src="${image.webformatURL}" alt="${image.tags}"/>
    </a>
    <div class="info">
    <div class="info-item">
    <p>Likes</p>
    <p>${image.likes}</p>
    </div>
    <div class="info-item">
    <p>Views</p>
    <p>${image.views}</p>
    </div>
    <div class="info-item">
    <p>Comments</p>
    <p>${image.comments}</p>
    </div>
    <div class="info-item">
    <p>Downloads</p>
    <p>${image.downloads}</p>
    </div>
    </div>
    </li>
    `)
    .join("")

    gallery.insertAdjacentHTML("beforeend", markup);

    lightbox.refresh();
};

export function clearGallery() {
    gallery.innerHTML = "";
};

const loader = document.querySelector(".loader")

export function showLoader() {
    loader.classList.add("active")
};

export function hideLoader() {
    loader.classList.remove("active")
};