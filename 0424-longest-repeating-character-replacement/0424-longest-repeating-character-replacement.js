
var characterReplacement = function(s, k) {
    const freq = new Array(26).fill(0);

    let left = 0;
    let maxFreq = 0;
    let maxLength = 0;

    for (let right = 0; right < s.length; right++) {

        // Add the current character to the window
        const index = s.charCodeAt(right) - 65;
        freq[index]++;

        // Update maximum frequency
        maxFreq = Math.max(maxFreq, freq[index]);

        // Shrink the window if replacements exceed k
        while ((right - left + 1) - maxFreq > k) {
            const leftIndex = s.charCodeAt(left) - 65;
            freq[leftIndex]--;
            left++;
        }

        // Update the maximum valid window length
        maxLength = Math.max(maxLength, right - left + 1);
    }

    return maxLength;
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna