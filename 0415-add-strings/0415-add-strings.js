
/**
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var addStrings = function(num1, num2) {
    let i = num1.length - 1;
    let j = num2.length - 1;

    let carry = 0;
    let result = "";

    while (i >= 0 || j >= 0 || carry > 0) {
        let sum = carry;

        // Add digit from num1
        if (i >= 0) {
            sum += num1.charCodeAt(i) - 48;
            i--;
        }

        // Add digit from num2
        if (j >= 0) {
            sum += num2.charCodeAt(j) - 48;
            j--;
        }

        // Calculate carry and current digit
        result = (sum % 10) + result;
        carry = Math.floor(sum / 10);
    }

    return result;
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna