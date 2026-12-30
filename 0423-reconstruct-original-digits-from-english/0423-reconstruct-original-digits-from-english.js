/**
 * @param {string} s
 * @return {string}
 */

var originalDigits = function(s) {
    const count = new Array(26).fill(0);

    // Count frequency of every character
    for (const ch of s) {
        count[ch.charCodeAt(0) - 97]++;
    }

    const digits = new Array(10).fill(0);

    // Identify digits using unique characters
    digits[0] = count[25]; // z -> zero
    digits[2] = count[22]; // w -> two
    digits[4] = count[20]; // u -> four
    digits[6] = count[23]; // x -> six
    digits[8] = count[6];  // g -> eight

    // Identify remaining digits after removing known digits
    digits[3] = count[7] - digits[8]; // h -> three
    digits[5] = count[5] - digits[4]; // f -> five
    digits[7] = count[18] - digits[6]; // s -> seven

    digits[1] = count[14] - digits[0] - digits[2] - digits[4]; // o -> one

    digits[9] = count[8] - digits[5] - digits[6] - digits[8]; // i -> nine

    // Build the result in ascending order
    let result = "";

    for (let i = 0; i <= 9; i++) {
        result += String(i).repeat(digits[i]);
    }

    return result;
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna