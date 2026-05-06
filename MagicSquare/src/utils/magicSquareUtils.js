// utils/magicSquareUtils.js

/**
 * 홀수 마방진 정답 생성 (Siamese Method)
 */
export const generateMagicSquare = (n) => {
    const magic = Array.from(Array(n), () => Array(n).fill(0));
    let r = 0, c = Math.floor(n / 2);
    for (let i = 1; i <= n * n; i++) {
        magic[r][c] = i;
        let nextR = (r - 1 + n) % n;
        let nextC = (c + 1) % n;
        if (magic[nextR][nextC] !== 0) {
        r = (r + 1) % n;
        } else {
        r = nextR;
        c = nextC;
        }
    }

    return magic.flat();
};

/**
 * 마방진 합 검증 로직
 */
export const checkMagicSum = (currentGrid, size, targetSum) => {
    if (currentGrid.includes('') || currentGrid.length === 0) return false;

    const matrix = [];
    for (let i = 0; i < size; i++) {
        matrix.push(currentGrid.slice(i * size, i * size + size));
    }

    const sums = [];
    // 행/열 합
    for (let i = 0; i < size; i++) {
        let rS = 0, cS = 0;
        for (let j = 0; j < size; j++) {
        rS += matrix[i][j];
        cS += matrix[j][i];
        }
        sums.push(rS, cS);
    }
    // 대각선 합
    let d1 = 0, d2 = 0;
    for (let i = 0; i < size; i++) {
        d1 += matrix[i][i];
        d2 += matrix[i][size - 1 - i];
    }
    sums.push(d1, d2);

    return sums.every(s => s === targetSum);
};

/**
 * 숫자 유효성 검사 (중복, 범위)
 */
export const validateGrid = (currentGrid, size) => {
    const newErrors = [];
    const maxVal = size * size;
    const seen = {};

    currentGrid.forEach((val, idx) => {
        if (val === '') return;
        if (val <= 0 || val > maxVal) newErrors.push(idx);
        if (seen[val] !== undefined) {
        newErrors.push(idx);
        newErrors.push(seen[val]);
        } else {
        seen[val] = idx;
        }
    });

    return [...new Set(newErrors)];
};