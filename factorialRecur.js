const factorial = (n) => {
    let fact = 1;
    for (i = 1; i <= n; i++) {
        fact *= i;
    }
    return fact;
}

const factorial1 = (n) => {

    if (n === 1) {
        return 1
    }

    return n * factorial1(n - 1);
}

console.log(factorial(4))