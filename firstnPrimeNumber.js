const checkPrime = (n) => {

    for (let i = 2; i * i <= n; i++) {
        if (n % i === 0) {
            return false
        }
    }

    return true

}

const firstNPrime = (n) => {
    for(let i=1;i<=n;i++){
        if(checkPrime(i)){
            console.log(i)
        }
    }

}

firstNPrime(25);