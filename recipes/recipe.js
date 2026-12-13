// Portion slider for recipe pages.
//
// Every number in the ingredients table is written like this:
//     <span class="kcal" data-base="111.6">111.6</span>
// data-base is the value for a 100% portion. Leave data-base out when you
// don't know the value yet: the cell shows "?" and so does its column total.
// Quantities in another unit than grams get data-unit, e.g. data-unit="pcs";
// they are scaled but not added to the total weight.

// One entry per table column: the class of its cells, the id of its total,
// and how many decimals to show.
const COLUMNS = [
    { cell: "quantity", total: "total-grams", decimals: 1 },
    { cell: "price", total: "total-price", decimals: 2 },
    { cell: "kcal", total: "total-kcal", decimals: 1 },
    { cell: "protein", total: "total-protein", decimals: 2 },
    { cell: "fat", total: "total-fat", decimals: 2 },
    { cell: "carbs", total: "total-carbs", decimals: 2 },
    { cell: "sugars", total: "total-sugars", decimals: 2 },
    { cell: "fibre", total: "total-fibre", decimals: 2 },
    { cell: "salt", total: "total-salt", decimals: 2 },
];

const portionSlider = document.querySelector("#portion-slider");
const portionValue = document.querySelector("#portion-value");

function updatePortion() {
    const percentage = Number(portionSlider.value);
    const multiplier = percentage / 100;

    portionValue.textContent = `${percentage}%`;

    COLUMNS.forEach(function (column) {
        let sum = 0;
        let complete = true;

        document.querySelectorAll(`.ingredients-table tbody .${column.cell}`)
            .forEach(function (cell) {
                if (cell.dataset.base === undefined || cell.dataset.base === "") {
                    cell.textContent = "?";
                    complete = false;
                    return;
                }

                const value = Number(cell.dataset.base) * multiplier;
                cell.textContent = column.cell === "price"
                    ? value.toFixed(2)
                    : Number(value.toFixed(2));

                // Pieces, spoons etc. can't be added to grams.
                if (cell.dataset.unit && cell.dataset.unit !== "g") {
                    complete = false;
                    return;
                }

                sum += value;
            });

        const total = document.getElementById(column.total);
        if (total) {
            total.textContent = complete ? sum.toFixed(column.decimals) : "?";
        }
    });
}

// Big points on the slider, in percent: half a portion, then 1, 2, 3…
// Each has its number written inside, so cooking for two or three people
// is easy. The slider itself still moves in 1% steps for gradual changes.
const PORTION_POINTS = [50, 100, 200, 300, 400, 500];

function addPortionPoints() {
    const min = Number(portionSlider.min);
    const max = Number(portionSlider.max);

    const wrap = document.createElement("div");
    wrap.className = "slider-wrap";
    portionSlider.before(wrap);
    wrap.appendChild(portionSlider);

    PORTION_POINTS.forEach(function (value) {
        if (value < min || value > max) return;

        const point = document.createElement("span");
        point.className = "portion-point";
        point.dataset.value = value;
        point.textContent = value / 100;
        point.setAttribute("aria-hidden", "true");
        // place the point at the matching spot on the slider
        point.style.setProperty("--position", (value - min) / (max - min));
        wrap.appendChild(point);
    });
}

function highlightPortionPoint() {
    document.querySelectorAll(".portion-point").forEach(function (point) {
        point.classList.toggle("current", point.dataset.value === portionSlider.value);
    });
}

// Magnetic points: while dragging with the mouse or a finger, the handle
// snaps onto a point when it comes within SNAP_DISTANCE of one.
// The arrow keys don't snap, so 1% steps (e.g. 195%) are still possible.
const SNAP_DISTANCE = 5;
let dragging = false;

function snapToPoint() {
    if (!dragging) return;

    const value = Number(portionSlider.value);
    const nearest = PORTION_POINTS.find(function (point) {
        return Math.abs(value - point) <= SNAP_DISTANCE;
    });

    if (nearest !== undefined) {
        portionSlider.value = nearest;
    }
}

if (portionSlider) {
    addPortionPoints();
    portionSlider.addEventListener("pointerdown", function () { dragging = true; });
    document.addEventListener("pointerup", function () { dragging = false; });
    portionSlider.addEventListener("input", snapToPoint);
    portionSlider.addEventListener("input", updatePortion);
    portionSlider.addEventListener("input", highlightPortionPoint);
    updatePortion();
    highlightPortionPoint();
}
