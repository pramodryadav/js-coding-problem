//words or phrases that are formed by rearranging the letters of another word or phrase

const checkAnagram = (str1, str2)=>{

    if(str1.length !== str2.length){
        return false
    }

    const sortString = (str) => {
        return str.split("").sort().join("");
    }

    return sortString(str1) === sortString(str2)
}


const checkAnagram1 = (str1,str2)=>{
    if(str1.length !== str2.length){
        return false
    }

    const charCount = (str) => {
        count = {};
        for(let char of str){
            count[char] = (count[char] || 0) +1;
        }
        return count
    }
  

    const charCount1 = charCount(str1?.toLowerCase());
    const charCount2 = charCount(str2?.toLowerCase());
    for(char in charCount1){
        if(charCount1[char] !== charCount2[char]){
            return false;
        }
    }

    return true
}

const isAnagram = checkAnagram("silent","listen");
if(isAnagram){
    console.log("string is anagram")
}else{
    console.log("string is not anagram") 
}