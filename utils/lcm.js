const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));

module.exports = (arr) => {
    return arr.reduce((a, b) => (a * b) / gcd(a, b));
};