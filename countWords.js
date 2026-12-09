function countWords(str){
    let words = 0;
    let newStr = str.trim();
    for(let i=0;i<newStr.length;i++){
        if(newStr.charAt(i)===" "){
            words++;
        }
    }

    return words+1
}

let count =  countWords("  are you");
console.log(count)
