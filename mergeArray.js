function mergeArray(arr1, arr2) {
    //Implement your function here
    let mergedArray = []
    for (let i = 0; i < arr2.length; i++) {
        if (!mergedArray.includes(arr2[i])) {
            mergedArray.push(arr2[i]);
        }
    }
    return mergedArray
}