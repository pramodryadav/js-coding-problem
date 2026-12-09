

const secondLargest = (arr) => {
    let firstLargest = -Infinity;
    let secondLargest = -Infinity
    for(let i =0 ; i<arr.length;i++){
         if(arr[i]>firstLargest){
            secondLargest=firstLargest;
            firstLargest=arr[i]
         }
    }
  
    return secondLargest;
  }

let largest = secondLargest([10,85,69,120,250,345]);
console.log("largest",largest);
