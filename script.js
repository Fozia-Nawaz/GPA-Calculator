const coursesContainer = document.getElementById("coursesContainer");
const addCourseBtn = document.getElementById("addCourse");
const calculateBtn = document.getElementById("calculateGPA");
const result = document.getElementById("result");

// Add new course input row
addCourseBtn.addEventListener("click", () => {
  const courseDiv = document.createElement("div");
  courseDiv.classList.add("course");
  courseDiv.innerHTML = `
    <input type="text" class="course-name" placeholder="Course Name">
    <input type="number" class="credit" placeholder="Credits" min="0">
    <input type="number" class="grade" placeholder="Grade (0-100)" min="0" max="100">
  `;
  coursesContainer.appendChild(courseDiv);
});

// Calculate GPA
calculateBtn.addEventListener("click", () => {
  const grades = document.querySelectorAll(".grade");
  const credits = document.querySelectorAll(".credit");

  let totalPoints = 0;
  let totalCredits = 0;
  let valid = true;

  for (let i = 0; i < grades.length; i++) {
    const grade = parseFloat(grades[i].value);
    const credit = parseFloat(credits[i].value);

    if (isNaN(grade) || isNaN(credit) || grade < 0 || grade > 100 || credit <= 0) {
      valid = false;
      break;
    }

    // Convert grade to 4.0 scale
    let point = 0;
    if (grade >= 90) point = 4.0;
    else if (grade >= 80) point = 3.0;
    else if (grade >= 70) point = 2.0;
    else if (grade >= 60) point = 1.0;
    else point = 0;

    totalPoints += point * credit;
    totalCredits += credit;
  }

  if (!valid || totalCredits === 0) {
    result.textContent = " Please enter valid grades and credits!";
    result.style.color = "red";
  } else {
    const gpa = (totalPoints / totalCredits).toFixed(2);
    result.textContent = ` Your GPA is ${gpa}`;
    result.style.color = "green";
  }
});
