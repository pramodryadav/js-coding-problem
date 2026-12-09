

function fibonacciAtn(n, memo = {}) {

    if (n in memo) {
        return memo[n]
    }
    if (n <= 1) {
        return n
    }
    memo[n] = fibonacciAtn(n - 1, memo) + fibonacciAtn(n - 2, memo)
    return memo[n]
}



const fibuptoN = (n) => {
    let memo = {};
    for (let i = 0; i <= n; i++) {
        console.log(fibonacciAtn(i, memo))
    }

}

fibuptoN(15);



