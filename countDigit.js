function countDigit(num){
    let counter=0;
   while(num>0){
       num= Math.floor(num/10);
       counter++;
}
return counter
}