function findDuplicates(arr){
   
    let duplicates = [];
   
    for(let i=0; i<arr.length;i++){
         for(let j=i+1;j<arr.length;j++){

             if(arr[i]===arr[j]){
                 if(!duplicates.includes(arr[i])){
                     duplicates.push(arr[i]);
                 }
                 break;
             }
              
             
         }
       
    }

   
    
    
    return duplicates;
} 

// more efficient

const findDuplicate = (arr) => {
    let char = {};

    for (let i = 0; i < arr.length; i++) {
        const ele = arr[i];
        char[ele] = (char[ele] || 0) + 1;

    }

    for (let [key, value] of Object.entries(char)) {
        if (value > 1) {
            console.log(key)
        }

    }
}

// try two pointer approach


findDuplicate([1,2,3,1,4,5,3])