
const STRATEGIES = {
  NAIVE_RECURSIVE: "naive",
  DYNAMIC_MEMOIZED_RECURSIVE: "dynamic",
  BITTOM_UP: "bottomup"
}

//O(2^n)
export function naiveRecursive(n) {
  if (n === 0) return 0
  if (n === 1 || n === 2) return 1

  return naiveRecursive(n - 1) + naiveRecursive(n - 2)
}

export function dynamicFibonacci(n) {
  var memo = []

  function fibo(n) {
    if (memo[n]) return memo[n]
    if (n === 0) {
      memo[0] = 0
      return 0
    }
    if (n === 1) {
      memo[1] = 1
      return 1
    }
    if (n === 2) {
      memo[2] = 1
      return 1
    }


    return fibo(n - 1) + fibo(n - 2)
  }


  return fibo(n)

}


export function bottomUp(n) {
  if (n === 0) return 0
  if (n === 1 || n === 2) return 1

  var memo = [0, 1, 1]

  for (let index = 3; index <= n; index++) {
    memo.push(memo[index - 1] + memo[index - 2])
  }

  return memo[n]

}
