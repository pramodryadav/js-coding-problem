function binarySearch(arr, ele) {
    let left = 0;
    let right = arr.length - 1;
    let mid;
    while (left <= right) {
        mid = Math.floor((left + right) / 2);
        if (arr[mid] === ele) {
            return mid;
        } else if (arr[mid] < ele) {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }

}


let index = binarySearch([1, 2, 3, 4, 5], 5)
console.log("index", index)