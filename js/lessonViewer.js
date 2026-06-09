document.addEventListener('DOMContentLoaded', () => {
  const titleEl = document.getElementById('lesson-title');
  const contentEl = document.getElementById('lesson-content');
  const downloadBtn = document.getElementById('download-btn');
  const deleteBtn = document.getElementById('delete-btn');

  // 1. Get lesson ID from query param (?course=html)
  const params = new URLSearchParams(window.location.search);
  const courseId = params.get('course') || 'html'; // default

  const lessonData = {
    html: {
      title: "HTML Basics",
      content: `
        <p>HTML stands for HyperText Markup Language.</p>
        <p>It is used to structure content on the web using tags like <code>&lt;h1&gt;</code>, <code>&lt;p&gt;</code>, and <code>&lt;div&gt;</code>.</p>
        <pre><code>&lt;h1&gt;Hello World&lt;/h1&gt;</code></pre>
      `
    },
    css: {
      title: "CSS Styling",
      content: `
        <p>CSS is used to style HTML elements.</p>
        <pre><code>h1 { color: blue; }</code></pre>
      `
    },
    js: {
      title: "JavaScript Basics",
      content: `
        <p>JavaScript adds interactivity to your site.</p>
        <pre><code>console.log('Hello JS');</code></pre>
      `
    }
  };

  function renderLesson(lesson) {
    titleEl.textContent = lesson.title;
    contentEl.innerHTML = lesson.content;
  }

  // 2. Try to load from localStorage
  const localKey = `syntech-lesson-${courseId}`;
  const savedLesson = localStorage.getItem(localKey);
  if (savedLesson) {
    renderLesson(JSON.parse(savedLesson));
  } else {
    const lesson = lessonData[courseId];
    if (lesson) {
      renderLesson(lesson);
    } else {
      titleEl.textContent = "Lesson not found";
    }
  }

  // 3. Download for offline
  downloadBtn.addEventListener('click', () => {
    const lesson = lessonData[courseId];
    if (lesson) {
      localStorage.setItem(localKey, JSON.stringify(lesson));
      alert('Lesson downloaded for offline use!');
    }
  });

  // 4. Delete offline copy
  deleteBtn.addEventListener('click', () => {
    localStorage.removeItem(localKey);
    alert('Offline copy deleted.');
  });
});
