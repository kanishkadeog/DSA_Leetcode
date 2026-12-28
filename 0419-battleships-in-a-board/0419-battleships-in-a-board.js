
/**
 * @param {character[][]} board
 * @return {number}
 */
var countBattleships = function(board) {
    const m = board.length;
    const n = board[0].length;

    let count = 0;

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {

            // Skip empty cells
            if (board[i][j] === '.') {
                continue;
            }

            // Check whether there is a battleship
            // immediately above or to the left
            if (
                (i > 0 && board[i - 1][j] === 'X') ||
                (j > 0 && board[i][j - 1] === 'X')
            ) {
                continue;
            }

            // This is the starting cell of a battleship
            count++;
        }
    }

    return count;
};


// Synced seamlessly with LeetHub Pro
// Pro features: https://bit.ly/leethubpro | Free version: https://bit.ly/leethubv4
// Get it here: https://chromewebstore.google.com/detail/bcilpkkbokcopmabingnndookdogmbna