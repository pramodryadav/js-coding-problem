const palindrome = (n) => {
    console.log("given number", n)
    let input = n;
    let sum = 0;
    while (n > 0) {
        let remainder = n % 10;
        sum = sum * 10 + remainder;
        n = Math.floor(n / 10);
    }

    return input === sum


}

const nextPalindrome = (n) => {
  
    while (!palindrome(n)) {
        n++;
    }

    return n;
}

let res = nextPalindrome(112);
console.log("res", res)
