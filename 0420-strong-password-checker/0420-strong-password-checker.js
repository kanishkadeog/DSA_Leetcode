
/**
 * @param {string} password
 * @return {number}
 */
var strongPasswordChecker = function(password) {
    const n = password.length;

    // Step 1: Check missing character types
    let missing = 3;

    if (/[a-z]/.test(password)) missing--;
    if (/[A-Z]/.test(password)) missing--;
    if (/[0-9]/.test(password)) missing--;

    // Step 2: Find repeating character sequences
    const runs = [];

    let replacements = 0;
    let i = 0;

    while (i < n) {
        let j = i;

        while (
            j < n &&
            password[j] === password[i]
        ) {
            j++;
        }

        const len = j - i;

        if (len >= 3) {
            runs.push(len);
            replacements += Math.floor(len / 3);
        }

        i = j;
    }

    // Step 3: Password is too short
    if (n < 6) {
        return Math.max(missing, 6 - n);
    }

    // Step 4: Password is within valid length
    if (n <= 20) {
        return Math.max(missing, replacements);
    }

    // Step 5: Password is too long
    let deletions = n - 20;

    // First priority: runs where len % 3 === 0
    for (let len of runs) {
        if (deletions === 0) break;

        if (len % 3 === 0) {
            deletions--;
            replacements--;
        }
    }

    // Second priority: runs where len % 3 === 1
    for (let len of runs) {
        if (deletions < 2) break;

        if (len % 3 === 1) {
            deletions -= 2;
            replacements--;
        }
    }

    // Third priority: every 3 deletions reduce
    // one additional replacement
    const reduction = Math.min(
        replacements,
        Math.floor(deletions / 3)
    );

    replacements -= reduction;

    // All remaining mandatory deletions + replacements
    return (n - 20) + Math.max(missing, replacements);
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna