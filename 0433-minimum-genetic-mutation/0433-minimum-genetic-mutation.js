
/**
 * @param {string} startGene
 * @param {string} endGene
 * @param {string[]} bank
 * @return {number}
 */
var minMutation = function(startGene, endGene, bank) {
    const bankSet = new Set(bank);

    // End gene must be present in the bank
    if (!bankSet.has(endGene)) {
        return -1;
    }

    const genes = ['A', 'C', 'G', 'T'];

    const queue = [[startGene, 0]];
    const visited = new Set([startGene]);

    let front = 0;

    while (front < queue.length) {
        const [currentGene, mutations] = queue[front++];

        // Destination reached
        if (currentGene === endGene) {
            return mutations;
        }

        // Try changing each character
        for (let i = 0; i < currentGene.length; i++) {
            for (const char of genes) {
                if (char === currentGene[i]) {
                    continue;
                }

                const mutatedGene =
                    currentGene.slice(0, i) +
                    char +
                    currentGene.slice(i + 1);

                // Only valid and unvisited genes are allowed
                if (bankSet.has(mutatedGene) && !visited.has(mutatedGene)) {
                    visited.add(mutatedGene);
                    queue.push([mutatedGene, mutations + 1]);
                }
            }
        }
    }

    return -1;
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna