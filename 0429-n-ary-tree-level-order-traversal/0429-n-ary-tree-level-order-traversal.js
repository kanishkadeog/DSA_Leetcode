/**
 * // Definition for a _Node.
 * function _Node(val,children) {
 *    this.val = val;
 *    this.children = children;
 * };
 */

/**
 * @param {_Node|null} root
 * @return {number[][]}
 */

var levelOrder = function(root) {
    if (root === null) {
        return [];
    }

    const result = [];
    const queue = [root];

    while (queue.length > 0) {

        // Number of nodes in the current level
        const levelSize = queue.length;

        const currentLevel = [];

        // Process all nodes of this level
        for (let i = 0; i < levelSize; i++) {

            const node = queue.shift();

            // Store current node's value
            currentLevel.push(node.val);

            // Add all children to the queue
            for (const child of node.children) {
                queue.push(child);
            }
        }

        // Store the current level
        result.push(currentLevel);
    }

    return result;
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna