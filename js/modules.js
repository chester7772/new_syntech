const params = new URLSearchParams(window.location.search);
const courseId = params.get("course");  // gets ?course=html

const course = courses.find(c => c.id === courseId);

if (course) {
  const container = document.getElementById("modules-container");

  course.modules.forEach((module, index) => {
    const card = document.createElement("div");
    card.className = "module-card";
    card.innerHTML = `
      <h3>${module.title}</h3>
      <a href="lesson.html?course=${courseId}&module=${index}&lesson=0">Start Lesson</a>
      <a href="quiz.html?course=${courseId}&module=${index}">Take Quiz</a>
    `;
    container.appendChild(card);
  });
} else {
  console.error("Course not found");
}
