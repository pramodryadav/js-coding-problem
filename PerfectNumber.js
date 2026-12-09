const perfectNumber = (number) => {
    let sum = 0;
    for(let i=1;i<number/2;i++){
        if(number%i===0){
            sum+=i;
        }
    }
    return sum===number
}

const isPerfect = perfectNumber(24);
if(isPerfect){
    console.log("Perfect number")
}else{
    console.log("Not a Perfect number")
}