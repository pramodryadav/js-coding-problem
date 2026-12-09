const nonRepeatingChar = (str) => {
    let char = {};

    for (let i = 0; i < str.length; i++) {
        let lowerCaseChar = str[i]?.toLowerCase();
        char[lowerCaseChar] = (char[lowerCaseChar] || 0) + 1;

    }

    for (let [key, value] of Object.entries(char)) {
        if (value === 1) {
            console.log(key)
        }

    }
}
nonRepeatingChar("Rameshwaram")