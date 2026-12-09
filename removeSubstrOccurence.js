
const removeSubstrOccurence = (str) => {
     while(str.includes("abc")){
        str = str.replace(/abc/,"")
     }
     return str;
}

const res = removeSubstrOccurence("daabcbaabcbc");
console.log("res",res);
