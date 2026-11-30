const portionSlider = document.querySelector("#portion-slider");
const portionValue = document.querySelector("#portion-value");

const quantities = document.querySelectorAll(".quantity");
const prices = document.querySelectorAll(".price");
const calories = document.querySelectorAll(".kcal");

const totalGrams = document.querySelector("#total-grams");
const totalPrice = document.querySelector("#total-price");
const totalKcal = document.querySelector("#total-kcal");

const proteins = document.querySelectorAll(".protein");
const fats = document.querySelectorAll(".fat");
const carbs = document.querySelectorAll(".carbs");
const sugars = document.querySelectorAll(".sugars");
const fibres = document.querySelectorAll(".fibre");
const salts = document.querySelectorAll(".salt");

const totalProtein = document.querySelector("#total-protein");
const totalFat = document.querySelector("#total-fat");
const totalCarbs = document.querySelector("#total-carbs");
const totalSugars = document.querySelector("#total-sugars");
const totalFibre = document.querySelector("#total-fibre");
const totalSalt = document.querySelector("#total-salt");

portionSlider.addEventListener("input", function () {
    const percentage = Number(portionSlider.value);
    const multiplier = percentage / 100;

    portionValue.textContent = `${percentage}%`;

    let gramsSum = 0;
    let priceSum = 0;
    let kcalSum = 0;
    let proteinSum = 0;
    let fatSum = 0;
    let carbsSum = 0;
    let sugarSum = 0;
    let fibreSum = 0;
    let saltSum = 0;

    quantities.forEach(function (ingredient) {
        const baseQuantity = Number(ingredient.dataset.base);
        const newQuantity = baseQuantity * multiplier;

        ingredient.textContent = Number(newQuantity.toFixed(2));

        gramsSum += newQuantity;
    });

    prices.forEach(function (ingredient) {
        const basePrice = Number(ingredient.dataset.base);
        const newPrice = basePrice * multiplier;

        ingredient.textContent = newPrice.toFixed(2);

        priceSum += newPrice;
    });

    calories.forEach(function (ingredient) {
        const baseKcal = Number(ingredient.dataset.base);
        const newKcal = baseKcal * multiplier;

        ingredient.textContent = Number(newKcal.toFixed(2));

        kcalSum += newKcal;
    });

    proteins.forEach(function (ingredient) {
        const baseProtein = Number(ingredient.dataset.base);
        const newProtein = baseProtein * multiplier;

        ingredient.textContent = Number(newProtein.toFixed(2));

        proteinSum += newProtein;
    });

    fats.forEach(function (ingredient) {
        const baseFat = Number(ingredient.dataset.base);
        const newFat = baseFat * multiplier;

        ingredient.textContent = Number(newFat.toFixed(2));

        fatSum += newFat;
    });

    carbs.forEach(function (ingredient) {
        const baseCarbs = Number(ingredient.dataset.base);
        const newCarbs = baseCarbs * multiplier;

        ingredient.textContent = Number(newCarbs.toFixed(2));

        carbsSum += newCarbs;
    });

    sugars.forEach(function (ingredient) {
        const baseSugar = Number(ingredient.dataset.base);
        const newSugar = baseSugar * multiplier;

        ingredient.textContent = Number(newSugar.toFixed(2));

        sugarSum += newSugar;
    });

    fibres.forEach(function (ingredient) {
        const baseFibre = Number(ingredient.dataset.base);
        const newFibre = baseFibre * multiplier;

        ingredient.textContent = Number(newFibre.toFixed(2));

        fibreSum += newFibre;
    });

    salts.forEach(function (ingredient) {
        const baseSalt = Number(ingredient.dataset.base);
        const newSalt = baseSalt * multiplier;

        ingredient.textContent = Number(newSalt.toFixed(2));

        saltSum += newSalt;
    });

    totalGrams.textContent = gramsSum.toFixed(1);
    totalPrice.textContent = priceSum.toFixed(2);
    totalKcal.textContent = kcalSum.toFixed(2);

    totalProtein.textContent = proteinSum.toFixed(2);
    totalFat.textContent = fatSum.toFixed(2);
    totalCarbs.textContent = carbsSum.toFixed(2);
    totalSugars.textContent = sugarSum.toFixed(2);
    totalFibre.textContent = fibreSum.toFixed(2);
    totalSalt.textContent = saltSum.toFixed(2);
});

portionSlider.dispatchEvent(new Event("input"));