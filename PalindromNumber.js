const palindrome = (number) => {
     let sum = 0;
     let originalNumber = number;
     while(number>0){
        let remainder = number% 10;
        sum= sum*10+remainder;
        number=Math.floor(number/10);
     
        
     }

     return originalNumber===sum
    
     
}

const isPlindrome = palindrome(121);
if(isPlindrome){
    console.log("Number is palindrom ")
}else{
    console.log("Number is not palindrom ")
}