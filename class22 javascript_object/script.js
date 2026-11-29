
// /------------------------------- QESTION------------------------------ ///

let student = {
    name: "Aarav",
    age: "20",
    course: "B Tech CSE",
    subjects: ["DSA", "Web Dev", "Math"],
    isEnrolled: true

}
console.log(student);

//Print only name using dot notation
console.log(student.name);


// Print only age using dot notation
console.log(student.age);

// print the second subject from the subject array
console.log(student.subjects[1]);

// using brackets notation with the variable key = "course" , print the couese
let keyholder = "course";
console.log(student[keyholder]);

// Add a new key graduationYear=2026
student.graduationYear = "2026";
console.log(student.graduationYear);


// update inEnoralled to false 
student.isEnrolled = false;
console.log(student.isEnrolled);

// update age to 21
student.age = "21";
console.log(student.age);

// delete the name key
delete student.name;

// print the final student objects 
console.log(student);