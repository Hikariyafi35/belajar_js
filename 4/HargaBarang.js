const prices = [1000, 5000, 10000];
//const formattedPrices = [];

// for (let i = 0; i < prices.length; i++) {
//   formattedPrices.push(`Rp${prices[i]}`);
// }
const RpFormatPrices = prices.map((price) => `Rp${price}`);
console.log(RpFormatPrices); // Output: ["Rp1000", "Rp5000", "Rp10000"]