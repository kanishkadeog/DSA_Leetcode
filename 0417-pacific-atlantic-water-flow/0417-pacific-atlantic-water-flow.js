
/**
 * @param {number[][]} heights
 * @return {number[][]}
 */
var pacificAtlantic = function(heights) {
    const m = heights.length;
    const n = heights[0].length;

    const pacific = Array.from(
        { length: m },
        () => Array(n).fill(false)
    );

    const atlantic = Array.from(
        { length: m },
        () => Array(n).fill(false)
    );

    const directions = [
        [-1, 0], // Up
        [1, 0],  // Down
        [0, -1], // Left
        [0, 1]   // Right
    ];

    // DFS traversal
    function dfs(r, c, visited) {
        visited[r][c] = true;

        for (const [dr, dc] of directions) {
            const nr = r + dr;
            const nc = c + dc;

            // Check boundaries
            if (
                nr < 0 || nr >= m ||
                nc < 0 || nc >= n
            ) {
                continue;
            }

            // Already visited
            if (visited[nr][nc]) {
                continue;
            }

            // Reverse flow: move to equal or higher height
            if (heights[nr][nc] >= heights[r][c]) {
                dfs(nr, nc, visited);
            }
        }
    }

    // Step 1: Pacific Ocean (top and left edges)
    for (let r = 0; r < m; r++) {
        dfs(r, 0, pacific);
    }

    for (let c = 0; c < n; c++) {
        dfs(0, c, pacific);
    }

    // Step 2: Atlantic Ocean (bottom and right edges)
    for (let r = 0; r < m; r++) {
        dfs(r, n - 1, atlantic);
    }

    for (let c = 0; c < n; c++) {
        dfs(m - 1, c, atlantic);
    }

    // Step 3: Find cells reachable from both oceans
    const result = [];

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (pacific[r][c] && atlantic[r][c]) {
                result.push([r, c]);
            }
        }
    }

    return result;
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna