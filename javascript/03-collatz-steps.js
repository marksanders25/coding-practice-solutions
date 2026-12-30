// Jiki.io - Collatz Conjecture
// Note: Jiki currently bans while/for loops and has a shallow recursion limit,
// so the large test case (1_000_000) may fail on the platform.

function collatzSteps(number) {
  if (number === 1) {
    return 0;
  }

  if (number % 2 === 0) {
    return 1 + collatzSteps(number / 2);
  } else {
    return 1 + collatzSteps(3 * number + 1);
  }
}
