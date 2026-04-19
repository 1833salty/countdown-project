const btn = document.getElementById("calcBtn");

btn.addEventListener("click", () => {
    const mealCost = parseFloat(document.getElementById("mealCost").value);
    const tipPercent = parseFloat(document.getElementById("tipPercent").value);

    const tipAmount = mealCost * (tipPercent / 100);
    const total = mealCost + tipAmount;

    document.getElementById("result").textContent =
        "Meal Cost: $" + mealCost.toFixed(2) +
        " | Tip: $" + tipAmount.toFixed(2) +
        " | Total: $" + total.toFixed(2);
});