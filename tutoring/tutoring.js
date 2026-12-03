
/* =================================
   SUBJECT DROPDOWNS
================================= */

const subjects = document.querySelectorAll(".subjects li");

subjects.forEach(function (subject) {
    const heading = subject.querySelector("h3");
    const description = subject.querySelector("p");

    if (!heading || !description) return;

    description.style.display = "none";
    heading.style.cursor = "pointer";

    heading.addEventListener("click", function () {
        if (description.style.display === "none") {
            description.style.display = "block";
        } else {
            description.style.display = "none";
        }
    });
});
