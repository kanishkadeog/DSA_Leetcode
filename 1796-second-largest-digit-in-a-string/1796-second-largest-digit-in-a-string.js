
var secondHighest = function(s) {
    const digits = new Set();

    // Collect distinct digits
    for (const ch of s) {
        if (ch >= '0' && ch <= '9') {
            digits.add(Number(ch));
        }
    }

    // Convert Set to array and sort in descending order
    const arr = [...digits].sort((a, b) => b - a);

    // Return second largest distinct digit
    return arr.length >= 2 ? arr[1] : -1;
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna