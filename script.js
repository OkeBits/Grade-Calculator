document.addEventListener("DOMContentLoaded", () => {
  const gradesContainer = document.getElementById("gradesContainer");
  const addGradeBtn = document.getElementById("addGradeBtn");
  const averageResult = document.getElementById("averageResult");

  let gradeCount = 1;

  // Add new grade input
  addGradeBtn.addEventListener("click", () => {
    gradeCount++;
    const label = document.createElement("label");
    label.setAttribute("for", `grade${gradeCount}`);
    label.textContent = `Grade ${gradeCount}:`;

    const input = document.createElement("input");
    input.type = "number";
    input.id = `grade${gradeCount}`;
    input.className = "grade-input";
    input.min = 0;
    input.max = 100;
    input.step = "0.01";
    input.setAttribute("aria-label", `Grade ${gradeCount}`);

    gradesContainer.appendChild(label);
    gradesContainer.appendChild(input);

    input.addEventListener("input", calculateAverage);
  });

  // Calculate average in real-time
  function calculateAverage() {
    const gradeInputs = document.querySelectorAll(".grade-input");
    let total = 0;
    let count = 0;

    gradeInputs.forEach(input => {
      if (input.value !== "") {
        total += parseFloat(input.value);
        count++;
      }
    });

    const average = count > 0 ? (total / count).toFixed(2) : 0;
    averageResult.textContent = average;
  }

  // Attach input listener for the first field
  document.getElementById("grade1").addEventListener("input", calculateAverage);
});
