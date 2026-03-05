let marks = 85;
let grade;

switch (true) {
    case (marks >= 90):
        grade = "A";
        break;
    case (marks >= 75):
        grade = "B";
        break;
    case (marks >= 60):
        grade = "C";
        break;
    default:
        grade = "F";
}
console.log("Grade: " + grade);