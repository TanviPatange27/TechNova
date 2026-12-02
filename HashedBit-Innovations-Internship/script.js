// Display even numbers from 1 to 100

for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}



// 2. Calculator using switch inside a function

// function calculator(num1, num2, operator) {
//     switch (operator) {
//         case "+":
//             return num1 + num2;

//         case "-":
//             return num1 - num2;

//         case "*":
//             return num1 * num2;

//         case "/":
//             if (num2 === 0) {
//                 return "Cannot divide by zero";
//             }
//             return num1 / num2;

//         default:
//             return "Invalid operator";
//     }
// }

// console.log(calculator(10, 5, "+"));
// console.log(calculator(10, 5, "-"));
// console.log(calculator(10, 5, "*"));
// console.log(calculator(10, 5, "/"));


// 3. Calculate tax using switch
function findTax(salary) {
    let taxRate;

    switch (true) {
        case (salary > 0 && salary <= 500000):
            taxRate = 0;
            break;

        case (salary > 500000 && salary <= 1000000):
            taxRate = 10;
            break;

        case (salary > 1000000 && salary <= 1500000):
            taxRate = 20;
            break;

        case (salary > 1500000):
            taxRate = 30;
            break;

        default:
            return "Invalid salary";
    }

    let tax = (salary * taxRate) / 100;

    return tax;
}

console.log(findTax(400000));
console.log(findTax(800000));
console.log(findTax(1200000));
console.log(findTax(2000000));

// Question 4: Sum of products of corresponding digits

function sumOfProducts(n1, n2) {
    let sum = 0;

    while (n1 > 0 || n2 > 0) {
        let digit1 = n1 % 10;
        let digit2 = n2 % 10;

        sum += digit1 * digit2;

        n1 = Math.floor(n1 / 10);
        n2 = Math.floor(n2 / 10);
    }

    return sum;
}

// Test the function
console.log(sumOfProducts(6, 34));
console.log(sumOfProducts(12, 34));
console.log(sumOfProducts(123, 456));