const matchingElement = (arr1,arr2) => {

    // let common = arr1.filter((ele)=>arr2.includes(ele));
    // return common;
// method 2
    const set1 = new Set(arr1);
    const set2 = new Set(arr2);
   
    
    const common = [];
    for(const element of set1){
        if(set2.has(element)){
            common.push(element)
        }
    }

    return common
}

let arr1 = [1,2,3,4,5];
let arr2 = [5,4,7,2,1,6,3];
const common = matchingElement(arr1,arr2);
console.log("common",common);
