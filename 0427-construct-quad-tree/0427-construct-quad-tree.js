/**
 * // Definition for a QuadTree node.
 * function _Node(val,isLeaf,topLeft,topRight,bottomLeft,bottomRight) {
 *    this.val = val;
 *    this.isLeaf = isLeaf;
 *    this.topLeft = topLeft;
 *    this.topRight = topRight;
 *    this.bottomLeft = bottomLeft;
 *    this.bottomRight = bottomRight;
 * };
 */

/**
 * @param {number[][]} grid
 * @return {_Node}
 */

var construct = function(grid) {
    const n = grid.length;

    function build(row, col, size) {
        const firstValue = grid[row][col];

        // Check whether the current region is uniform
        let isSame = true;

        for (let i = row; i < row + size && isSame; i++) {
            for (let j = col; j < col + size; j++) {
                if (grid[i][j] !== firstValue) {
                    isSame = false;
                    break;
                }
            }
        }

        // If all cells have the same value, create a leaf
        if (isSame) {
            return new _Node(
                firstValue === 1,
                true,
                null,
                null,
                null,
                null
            );
        }

        // Divide the current region into four equal parts
        const half = size / 2;

        const topLeft = build(row, col, half);

        const topRight = build(row, col + half, half);

        const bottomLeft = build(row + half, col, half);

        const bottomRight = build(row + half, col + half, half);

        // Create an internal node
        return new _Node(
            true,
            false,
            topLeft,
            topRight,
            bottomLeft,
            bottomRight
        );
    }

    return build(0, 0, n);
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna