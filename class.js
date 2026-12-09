
class Student {

    constructor(name, age, address,perMonthFees) {
        this.name = name;
        this.age = age;
        this.address = address;
        this.fees = perMonthFees;
    }

    calculateFee(dueMonth){
        return dueMonth * this.fees
    }
}




let roll1 = new Student('tanu', '20', 'kukudha',20);
let roll2 = new Student('shiv', '10', 'kukudha',50);

console.log("roll1",roll1);
console.log("roll2",roll2);


let fee = roll1.calculateFee(8);
console.log(fee);

fee = roll2.calculateFee(8);
console.log(fee);

















