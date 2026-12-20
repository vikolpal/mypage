// Book club: clicking a season shows its details
// in the panel below the row.

const shelf = document.querySelector(".shelf");
const shelfDetails = document.querySelector(".shelf-details");

if (shelf && shelfDetails) {
    const books = shelf.querySelectorAll(".book");

    books.forEach(function (book) {
        const details = book.querySelector(".book-details");

        if (!details) return;

        book.addEventListener("click", function () {
            const alreadyOpen = book.classList.contains("selected");

            // Close everything first.
            books.forEach(function (other) {
                other.classList.remove("selected");
            });
            shelfDetails.classList.remove("has-content");

            if (alreadyOpen) return;

            book.classList.add("selected");

            // Show a copy, so the original stays inside its book.
            shelfDetails.replaceChildren(details.cloneNode(true));
            shelfDetails.classList.add("has-content");
        });
    });
}
