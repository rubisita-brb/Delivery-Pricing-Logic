function calculateShippingCost() {
    let orderTotal = Number(document.getElementById("totalOrder").value);
    let isPremium = document.getElementById("isPremium").value === "true";

    let shippingCost = (isPremium || orderTotal > 20) ? 0 : 2;

    document.getElementById("shippingCost").textContent = "Shipping: $" + shippingCost;
}