let str = "aabbbccd";
let char = {};

for (let i = 0; i < str.length; i++) {

    char[str[i]] = (char[str[i]] || 0) + 1;

}

for (let [key, value] of Object.entries(char)) {
    console.log(`${key}=`, value)
}
