const removeOccurence = (inputStr,charToRemove) => {
    let str = "";
    for(let char of inputStr){
        if(char===charToRemove) continue;
        str+=char
    }
    return str;
}

const str = removeOccurence("abbaccdeed","d");
console.log("str",str)