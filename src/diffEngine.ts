export interface DiffToken {
  value: string;
  type: "added" | "removed" | "unchanged";
}

export function computeTokenDiff(oldStr: string, newStr: string): DiffToken[] {
  // Tokenize while keeping whitespace separate so formatting doesn't break
  const tokenize = (str: string) => str.match(/\s+|[^\s]+/g) || [];

  const tokensA = tokenize(oldStr);
  const tokensB = tokenize(newStr);

  const N = tokensA.length;
  const M = tokensB.length;

  // Matrix initialization for Dynamic Programming LCS
  const dp: number[][] = Array(N + 1)
    .fill(0)
    .map(() => Array(M + 1).fill(0));

  for (let i = 1; i <= N; i++) {
    for (let j = 1; j <= M; j++) {
      if (tokensA[i - 1] === tokensB[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
    }
  }

  const result: DiffToken[] = [];
  let i = N,
    j = M;

  // Backtracking matrix state paths
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && tokensA[i - 1] === tokensB[j - 1]) {
      result.unshift({ value: tokensA[i - 1], type: "unchanged" });
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dp[i][j - 1] >= dp[i - 1][j])) {
      result.unshift({ value: tokensB[j - 1], type: "added" });
      j--;
    } else {
      result.unshift({ value: tokensA[i - 1], type: "removed" });
      i--;
    }
  }

  return result;
}
