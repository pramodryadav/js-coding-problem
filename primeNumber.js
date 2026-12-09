const checkPrime = (number) => {
    let isPrime = true
    for(let i=2;i*i<=number;i++){
       if(number%i===0){
          isPrime=false;
          break
       }
    }

    return isPrime
}



const printFirs100PrimeNumbers = () => {
    for(let i=1;i<=100;i++){
        if(checkPrime(i)){
            console.log(i)
        }
    }
}

printFirs100PrimeNumbers();