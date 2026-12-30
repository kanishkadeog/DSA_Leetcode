
/**
 * @param {number[]} nums
 * @return {number}
 */
var findMaximumXOR = function(nums) {
    let maxXOR = 0;
    let mask = 0;

    // Start from the most significant bit (bit 30)
    for (let i = 30; i >= 0; i--) {

        // Include the current bit
        mask |= (1 << i);

        const prefixes = new Set();

        // Store prefixes of all numbers
        for (const num of nums) {
            prefixes.add(num & mask);
        }

        // Try setting the current XOR bit to 1
        const candidate = maxXOR | (1 << i);

        let found = false;

        // Check whether two prefixes can produce candidate
        for (const prefix of prefixes) {
            if (prefixes.has(prefix ^ candidate)) {
                found = true;
                break;
            }
        }

        // Keep the bit if a valid pair exists
        if (found) {
            maxXOR = candidate;
        }
    }

    return maxXOR;
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna