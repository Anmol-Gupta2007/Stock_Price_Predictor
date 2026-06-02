function predictPrice() {
    const input = document.getElementById("prices").value;

    let prices = input
        .split(",")
        .map(x => parseFloat(x.trim()))
        .filter(x => !isNaN(x));

    if (prices.length < 2) {
        alert("Please enter at least 2 stock prices.");
        return;
    }

    const n = prices.length;

    let sumX = 0;
    let sumY = 0;
    let sumXY = 0;
    let sumX2 = 0;

    for (let i = 0; i < n; i++) {
        const x = i + 1;
        const y = prices[i];

        sumX += x;
        sumY += y;
        sumXY += x * y;
        sumX2 += x * x;
    }

    const slope =
        (n * sumXY - sumX * sumY) /
        (n * sumX2 - sumX * sumX);

    const intercept =
        (sumY - slope * sumX) / n;

    const nextX = n + 1;
    const predictedPrice =
        intercept + slope * nextX;

    document.getElementById("result").innerHTML =
        `Predicted Next Price: $${predictedPrice.toFixed(2)}`;
}
