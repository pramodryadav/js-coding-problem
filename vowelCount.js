const vowelConsonantCount = (str) => {
    const vowels= "aeiou";
    let vowel=0;
    let consonant=0;
    for(let char of str.toLowerCase()){
        if(vowels.includes(char)){
             vowel++
        }else{
            consonant++
        }
    }
    return{vowels:vowel,consonants:consonant}
}