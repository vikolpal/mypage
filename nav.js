// Site navigation, shared by every page.
// To add, rename or remove a section, change this list only.
const NAV_LINKS = [
    { label: "Home", path: "index.html" },
    { label: "Recipes", path: "recipes/recipes.html" },
    { label: "Writing", path: "writing/writing.html" },
    { label: "Tutoring", path: "tutoring/tutoring.html" },
    { label: "Book club", path: "book-club/book-club.html" },
    { label: "Cycling club", path: "cycling-club/cycling-club.html" },
    { label: "Photographs", path: "photographs/photographs.html" },
    { label: "Elsewhere", path: "elsewhere/elsewhere.html" },
];

// This file sits in the site's root folder, so its own address tells us
// where the root is, whichever folder the current page is in.
const siteRoot = new URL(".", document.currentScript.src);

document.addEventListener("DOMContentLoaded", function () {
    const nav = document.querySelector(".side-nav");
    if (!nav) return;

    const currentPage = new URL(location.pathname, location.href).href;
    const onHomePage = currentPage === new URL("index.html", siteRoot).href
        || currentPage === siteRoot.href;

    NAV_LINKS.forEach(function (link) {
        // The homepage doesn't need a link to itself.
        if (onHomePage && link.label === "Home") return;

        const a = document.createElement("a");
        a.href = new URL(link.path, siteRoot).href;
        a.textContent = link.label;

        if (a.href === currentPage) {
            a.setAttribute("aria-current", "page");
        }

        nav.appendChild(a);
    });
});
