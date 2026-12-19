function add(firstNumber, secondNumber) {
    let sum = firstNumber + secondNumber;
    return sum;
}

const sum = add(5, 5);
console.log(sum); // 10

const addArrow = (firstNumber, secondNumber) => {
     let sum = firstNumber + secondNumber;
    return sum;
};

const sumArrow = addArrow(10, 10);
console.log(sumArrow); // 20