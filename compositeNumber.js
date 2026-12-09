function Composite(number) {
    let answer; // This variable will store the result (true or false)
  
    // Initialize a variable to count the number of factors
      let count=0;
  
    // Loop through all integers from 1 up to 'number'.
    // Increment the count for each integer that is a divisor of 'number'.
  
    // After the loop, check if the count of factors is more than 2
       for(let i=1;i<=number;i++){
           if(number%i===0){
               count++;
           }
  }  
      
      answer = count>2?true : false;
          
  
    // Return the result
    return answer;
  }
  
  let res = Composite(1);
  console.log(res);