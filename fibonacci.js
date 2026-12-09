const fibonacci = (n) => {

    let a = 0;
    let b = 1;

    console.log(a, b);

    for (i = 0; i < n; i++) {
        let next = a + b;
        a = b;
        b = next;
        console.log(next);
    }
}

//fibonacci upto nth term using recursion

const fibonacci_1 = (n) => {
    for (i = 0; i < n; i++) {
        console.log(nthFibonacci(i))
    }
}


// Function to calculate the nth Fibonacci number using recursion
const nthFibonacci = (n) => {

    // Base case: if n is 0 or 1, return n
    if (n <= 1) {
        return n;
    }

    // Recursive case: sum of the two preceding Fibonacci numbers
    return nthFibonacci(n - 1) + nthFibonacci(n - 2);
}
//0,1,1,2,3,5

console.log("fibonacii", nthFibonacci(5));

// f(5) = f(4) + f(3);
//       f(4)=f(3) + f(2)=2+1=3;
//       f(3) = f(2) + f(1) = 1 + 1 = 2
//       so f(5) = 3+2=5;
// f(4) = f(3) + f(2);
//        f(3) = f(2)+f(1) = 1+1=2;
//        f(2) = f(1) + f(0) = 1+0 = 1;
//        so f(3) = 2+1 = 3
// f(3) = f(2) + f(1);
//        f(2) = f(1) + f(0) = 1+0 = 1;
//        f(1) = 1;
//        "so f(3) = 1+1=2"
// f(2) = f(1) + f(0) =1+0 =1



