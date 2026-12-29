function matrixQuestion(id, title, difficulty, description, name, examples, solution, hint, constraints) {
  return {
    id, title, difficulty, description, track: 'python', topic: 'Arrays',
    starterCode: { python: 'def ' + name + '(matrix):\n    pass\n' },
    solution: { python: 'def ' + name + '(matrix):\n' + solution, explanation: hint },
    examples: examples.slice(0, 2).map(([input, output]) => ({
      input: 'matrix = ' + JSON.stringify(input),
      output: JSON.stringify(output)
    })),
    testCases: examples.map(([input, expected]) => ({ input: [input], expected })),
    hints: [hint], constraints: [constraints]
  };
}

export const matrixQuestions = [
  matrixQuestion('prog-76', 'Sum Each Matrix Row', 'Easy',
    'Return a list containing the sum of each row in the matrix.',
    'row_sums', [[[[1, 2], [3, 4]], [3, 7]], [[[5]], [5]], [[[-2, 3], [0, 6]], [1, 6]]],
    '    return [sum(row) for row in matrix]',
    'Visit one row at a time and use sum on each row.', 'The matrix is nonempty and rectangular.'),
  matrixQuestion('prog-77', 'Matrix Column Maximums', 'Easy',
    'Return the largest value in each column, from left to right.',
    'column_maximums', [[[[1, 8], [5, 2]], [5, 8]], [[[4, 3, 2]], [4, 3, 2]], [[[-5], [-2]], [-2]]],
    '    return [max(row[col] for row in matrix) for col in range(len(matrix[0]))]',
    'For each column index, compare the values at that index across all rows.', 'The matrix is nonempty and rectangular.'),
  matrixQuestion('prog-78', 'Spiral Matrix', 'Medium',
    'Return the matrix values in clockwise spiral order, starting at the top left.',
    'spiral_order', [[[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [1, 2, 3, 6, 9, 8, 7, 4, 5]], [[[1, 2, 3]], [1, 2, 3]], [[[1], [2], [3]], [1, 2, 3]]],
    '    result = []\n    while matrix and matrix[0]:\n        result.extend(matrix.pop(0))\n        if matrix and matrix[0]:\n            for row in matrix:\n                result.append(row.pop())\n        if matrix and matrix[0]:\n            result.extend(reversed(matrix.pop()))\n        if matrix and matrix[0]:\n            for row in reversed(matrix):\n                result.append(row.pop(0))\n    return result',
    'Track the top, bottom, left and right edges. Check for a remaining row or column before visiting each edge.', 'The matrix is nonempty and rectangular.'),
  matrixQuestion('prog-79', 'Matrix Diagonal Difference', 'Easy',
    'For a square matrix, return the absolute difference between the sums of its two diagonals.',
    'diagonal_difference', [[[[1, 2], [3, 4]], 0], [[[1, 2, 3], [4, 5, 6], [7, 8, 10]], 1], [[[9]], 0]],
    '    n = len(matrix)\n    return abs(sum(matrix[i][i] - matrix[i][n - 1 - i] for i in range(n)))',
    'Compare positions i and n - 1 - i in each row.', 'The matrix is square and nonempty.'),
  matrixQuestion('prog-80', 'Reverse Matrix Rows', 'Easy',
    'Return a matrix with the elements of each row reversed.',
    'reverse_rows', [[[[1, 2, 3], [4, 5, 6]], [[3, 2, 1], [6, 5, 4]]], [[[7]], [[7]]], [[[0, -1]], [[-1, 0]]]],
    '    return [row[::-1] for row in matrix]',
    'Slice each row from the end toward the beginning.', 'The matrix is nonempty and rectangular.'),
  matrixQuestion('prog-81', 'Set Matrix Zeroes', 'Medium',
    'If a cell is zero, set its entire row and column to zero. Return the resulting matrix.',
    'set_zeroes', [[[[1, 2, 3], [4, 0, 6], [7, 8, 9]], [[1, 0, 3], [0, 0, 0], [7, 0, 9]]], [[[0, 1], [2, 3]], [[0, 0], [0, 3]]], [[[1, 2]], [[1, 2]]]],
    '    rows = {i for i, row in enumerate(matrix) if 0 in row}\n    cols = {j for row in matrix for j, value in enumerate(row) if value == 0}\n    return [[0 if i in rows or j in cols else value for j, value in enumerate(row)] for i, row in enumerate(matrix)]',
    'Record zero positions before changing any cells.', 'The matrix is nonempty and rectangular.'),
  matrixQuestion('prog-82', 'Diagonal Zigzag Traversal', 'Hard',
    'Return the matrix in diagonal zigzag order, starting with the top left and moving up and right on the next diagonal.',
    'diagonal_traversal', [[[[1, 2, 3], [4, 5, 6], [7, 8, 9]], [1, 2, 4, 7, 5, 3, 6, 8, 9]], [[[1, 2], [3, 4]], [1, 2, 3, 4]], [[[1, 2, 3]], [1, 2, 3]]],
    '    rows, cols = len(matrix), len(matrix[0])\n    result = []\n    for diagonal in range(rows + cols - 1):\n        cells = [(i, diagonal - i) for i in range(max(0, diagonal - cols + 1), min(rows - 1, diagonal) + 1)]\n        if diagonal % 2 == 0:\n            cells.reverse()\n        result.extend(matrix[i][j] for i, j in cells)\n    return result',
    'Cells on the same diagonal have the same row index plus column index. Alternate their traversal direction.', 'The matrix is nonempty and rectangular.')
];
