function isPalindrome(str) {
    return str === str.split('').reverse().join('');
}

function getPermutations(str) {
    let results = new Set();

    function permute(arr, l, r) {
        if (l === r) {
            results.add(arr.join('')); // Store unique permutations
        } else {
            for (let i = l; i <= r; i++) {
               
                
                [arr[l], arr[i]] = [arr[i], arr[l]]; // Swap
                console.log("arr",arr);
                permute(arr, l + 1, r);
                [arr[l], arr[i]] = [arr[i], arr[l]]; // Swap back
                console.log("swap back arr",arr);
            }
        }
    }

    permute(str.split(''), 0, str.length - 1);
    return Array.from(results); // Convert Set to Array
}

function findPalindromePermutations(str) {
    let permutations = getPermutations(str);
    let palindromes = permutations.filter(isPalindrome);
    
    return palindromes.length > 0 ? palindromes : ["No palindrome found"];
}

// Test
console.log(findPalindromePermutations("sadads")); // Expected output: Palindromes like "saddas", "dassad", etc.
