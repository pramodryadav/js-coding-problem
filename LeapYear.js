

const checkLeapYear = (year) => {
    let isLeapYear = false;
    if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
        isLeapYear = true
    }
    return isLeapYear
}


const isLeapYear = checkLeapYear(2020);
if (isLeapYear) {
    console.log("is leap year")
} else {
    console.log("Not a leap year")
}
