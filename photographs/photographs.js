// Photographs page: shows the photo list below as a gallery.
// Visitors order a print by email through a pre-filled mailto link.

// The address that print orders are sent to.
const ORDER_EMAIL = "hello@example.com";

// Where the photo preview files live, relative to this page.
const IMAGES_FOLDER = "imgs/";

// One entry per photo. Copy the preview file into the imgs folder,
// then add an entry here.
//
//   {
//       file: "morning-fog.jpg",   // file name inside the imgs folder
//       title: "Morning Fog",
//       film: "Kodak Gold 200",    // optional
//       camera: "Pentax K1000",    // optional
//       sizes: [                   // print sizes and prices
//           { size: "10×15 cm", price: 5 },
//           { size: "13×18 cm", price: 8 },
//       ],
//   },
const PHOTOS = [
    {
        file: "prague.jpg",
        title: "Prague Cemetery",
        sizes: [
            { size: "10×15 cm", price: 5 },
            { size: "13×18 cm", price: 8 },
            { size: "20×30 cm", price: 14 },
        ],
    },
    {
        file: "florence-duomo.jpg",
        title: "Florence from Piazzale Michelangelo",
        sizes: [
            { size: "10×15 cm", price: 5 },
            { size: "13×18 cm", price: 8 },
            { size: "20×30 cm", price: 14 },
        ],
    },
    {
        file: "cesky-krumlov.jpg",
        title: "Český Krumlov Rooftops",
        sizes: [
            { size: "10×15 cm", price: 5 },
            { size: "13×18 cm", price: 8 },
            { size: "20×30 cm", price: 14 },
        ],
    },
    {
        file: "mountain-valley.jpg",
        title: "Mountain Valley",
        sizes: [
            { size: "10×15 cm", price: 5 },
            { size: "13×18 cm", price: 8 },
            { size: "20×30 cm", price: 14 },
        ],
    },
];

document.addEventListener("DOMContentLoaded", function () {
    const gallery = document.getElementById("photo-gallery");
    if (!gallery) return;

    if (PHOTOS.length === 0) {
        const empty = document.createElement("p");
        empty.className = "photo-gallery-empty";
        empty.textContent = "No photographs added yet — come back soon.";
        gallery.appendChild(empty);
        return;
    }

    PHOTOS.forEach(function (photo) {
        gallery.appendChild(buildPhotoCard(photo));
    });
});

function buildPhotoCard(photo) {
    const card = document.createElement("article");
    card.className = "photo-card";

    // Preview image, linking to the full-size file.
    const previewLink = document.createElement("a");
    previewLink.className = "photo-preview";
    previewLink.href = IMAGES_FOLDER + photo.file;
    previewLink.target = "_blank";

    const img = document.createElement("img");
    img.src = IMAGES_FOLDER + photo.file;
    img.alt = photo.title;
    img.loading = "lazy";
    previewLink.appendChild(img);
    card.appendChild(previewLink);

    const title = document.createElement("h3");
    title.textContent = photo.title;
    card.appendChild(title);

    const metaParts = [];
    if (photo.film) metaParts.push(photo.film);
    if (photo.camera) metaParts.push(photo.camera);
    if (metaParts.length > 0) {
        const meta = document.createElement("p");
        meta.className = "photo-meta";
        meta.textContent = metaParts.join(" · ");
        card.appendChild(meta);
    }

    const sizeList = document.createElement("ul");
    sizeList.className = "photo-sizes";

    photo.sizes.forEach(function (printSize) {
        const item = document.createElement("li");

        const size = document.createElement("span");
        size.className = "photo-size";
        size.textContent = printSize.size;

        const price = document.createElement("span");
        price.className = "photo-price";
        price.textContent = printSize.price + " €";

        const order = document.createElement("a");
        order.className = "photo-order";
        order.href = buildOrderLink(photo, printSize);
        order.textContent = "Order";

        item.appendChild(size);
        item.appendChild(price);
        item.appendChild(order);
        sizeList.appendChild(item);
    });

    card.appendChild(sizeList);
    return card;
}

function buildOrderLink(photo, printSize) {
    const subject = "Print order: " + photo.title + " (" + printSize.size + ")";
    const body = [
        "Hello,",
        "",
        "I would like to order this print:",
        "",
        "Photo: " + photo.title,
        "Size: " + printSize.size,
        "Price: " + printSize.price + " €",
        "",
        "Name:",
        "Shipping address:",
        "",
        "Thank you!",
    ].join("\n");

    return "mailto:" + ORDER_EMAIL
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(body);
}
