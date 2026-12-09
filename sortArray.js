let arr = [12,5,14,10,8,3,9];

for(let i=0;i<arr.length;i++){
    for(j=i+1;j<arr.length;j++){
        let temp;
        if(arr[i]>arr[j]){
             temp = arr[i];
             arr[i]=arr[j];
             arr[j]=temp
        }
    }
}
console.log(arr)