// Q1) Create an array of Indian states. Remove names starting with vowels using filter().

let states = [
    "Maharashtra",
    "Andhra Pradesh",
    "Uttar Pradesh",
    "Assam",
    "Bihar",
    "Odisha",
    "Karnataka",
    "Arunachal Pradesh",
    "Gujarat",
    "Uttarakhand"
];

let result = states.filter(state => {
    return !["A", "E", "I", "O", "U"].includes(state[0].toUpperCase());
});

console.log(result);

// Q2) Reverse the words in a string.

let str = "I love my India";

let result1 = str.split(" ").reverse().join(" ");

console.log(result1);

// Q3) Convert INDIA into INDONESIA using splice().

let string = "INDIA";

let arr = string.split("");

arr.splice(3, 1, "O", "N", "E", "S");

let r1 = arr.join("");

console.log(r1);

// Q4) Count vowels and consonants in a string (minimum 20 characters).

let str1 = "JavaScript is very interesting";

let vowels = 0;
let consonants = 0;

for (let char of str1.toLowerCase()) {
    if (char >= "a" && char <= "z") {
        if ("aeiou".includes(char)) {
            vowels++;
        } else {
            consonants++;
        }
    }
}

console.log("Vowels:", vowels);
console.log("Consonants:", consonants);

// Q5) Replace a wrong word with a correct word using a function.

function correctfn(string, wrong, correct) {
    return string.replace(wrong, correct);
}

let result2 = correctfn(
    "I am learning Java.",
    "Java",
    "JavaScript"
);

console.log(result2);

// Q6) Filter numbers greater than 5.

let inputArr = [1, 2, 3, 9, 10, 7, 5, 4, 3];

let result3 = inputArr.filter(num => num > 5);

console.log(result3);

// Q7) Calculate the average marks of students using map() and reduce().

const students = [
    { name: "Ram", scores: [80, 70, 60] },
    { name: "Mohan", scores: [80, 70, 90] },
    { name: "Sai", scores: [60, 70, 80] },
    { name: "Hemang", scores: [90, 90, 80, 80] }
];

const result4 = students.map(student => {
    let total = student.scores.reduce((sum, marks) => sum + marks, 0);

    let average = total / student.scores.length;

    return {
        name: student.name,
        average: average
    };
});

console.log(result4);

// Q8) Find the repeated sum of digits until a single digit remains.

function sumOfDigits(num) {
    while (num > 9) {
        let sum = 0;

        while (num > 0) {
            sum += num % 10;
            num = Math.floor(num / 10);
        }

        num = sum;
    }

    return num;
}

console.log(sumOfDigits(456));

// Q9) Count the number of words in a paragraph.

function countWords(paragraph) {
    let words = paragraph.trim().split(/\s+/);

    return paragraph.trim() === "" ? 0 : words.length;
}

let paragraph = "JavaScript is a popular programming language";

console.log("Total words:", countWords(paragraph));

// Q10) Reverse a string.

function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log(reverseString("Hello"));

// Q11) Calculate the average marks of each student using array and object methods.

const studentss = {
    student1: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },

    student2: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },

    student3: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    }
};

let result5 = Object.entries(studentss).map(([name, subjectss]) => {

    let marks = Object.values(subjectss);

    let total = marks.reduce((sum, mark) => sum + mark, 0);

    let average = total / marks.length;

    return {
        [name]: {
            average: average
        }
    };
});

console.log(result5);