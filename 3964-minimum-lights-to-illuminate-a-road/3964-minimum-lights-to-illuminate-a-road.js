
/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function(lights) {
    const n = lights.length;
    const diff = new Array(n + 1).fill(0);

    // Step 1: Record existing bulb coverage
    for (let i = 0; i < n; i++) {
        if (lights[i] > 0) {
            const left = Math.max(0, i - lights[i]);
            const right = Math.min(n - 1, i + lights[i]);

            diff[left]++;
            diff[right + 1]--;
        }
    }

    // Step 2: Sweep from left to right
    let coverage = 0;
    let answer = 0;

    for (let i = 0; i < n; i++) {
        coverage += diff[i];

        // Already illuminated
        if (coverage > 0) {
            continue;
        }

        // Install a new bulb at i + 1 (or n - 1)
        answer++;

        // Its coverage is [i, i + 2], clipped to the road
        coverage++;

        const right = Math.min(n - 1, i + 2);

        // Remove its coverage after the right endpoint
        diff[right + 1]--;
    }

    return answer;
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna