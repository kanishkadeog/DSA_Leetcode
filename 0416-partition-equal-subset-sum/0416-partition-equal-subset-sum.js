
/**
 * @param {number[]} nums
 * @return {boolean}
 */
var canPartition = function(nums) {
    // Step 1: Calculate total sum
    const total = nums.reduce((sum, num) => sum + num, 0);

    // Step 2: Equal partition is impossible if sum is odd
    if (total % 2 !== 0) {
        return false;
    }

    const target = total / 2;

    // Step 3: DP array
    const dp = new Array(target + 1).fill(false);

    // Sum 0 is always possible (empty subset)
    dp[0] = true;

    // Step 4: Process each number
    for (let num of nums) {
        // Traverse backwards to avoid reusing an element
        for (let j = target; j >= num; j--) {
            dp[j] = dp[j] || dp[j - num];
        }
    }

    return dp[target];
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna