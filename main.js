function generateReport(studentName, score, subject) {
let Status;
let grade;


if (score>=90 ){
    grade="A"
    Status="Excellent🔥"
}
else if(score>=75){
    grade="B"
    Status="Very Good"
}
else if(score>=60){
    grade= "C"
    Status="good🙂"
}
else {
     grade= "f"
    Status="Needs Improvement😔"
}
    return`
    Name:${studentName}
    subject:${subject}
    score:${score}
    grade:${grade}
    Status:${Status}`
    
}
console.log(generateReport("Ahmed", 92, "Math"));