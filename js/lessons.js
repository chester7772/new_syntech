console.log("lessons.js is running!");
document.addEventListener('DOMContentloaded' , () =>{

  

    const courseData = [
        {
            id: "html",
            title: "HTML Basics",
            description: "Learn how to structure content with HTML.",
            link: "lesson.html?course=html"
        },

        
        {
            id: "css",
            title: "CSS Fundamentals",
            description: "Style your web pages beautifully.",
            link: "lesson.html?course=css"
        },

        
        {
            id: "js",
            title: "JavaScript Essentials",
            description: "Make your site interactive with javascript.",
            link: "lesson.html?course=js"
        }
    ];
    const container = document.querySelector('.course-grid');

    if (!container) {
        console.error("Error: .course-grid not found");
        return;
    }

    courseData.forEach(course => {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.innerHTML = `<h3>${course.title}</h3> <p>${course.description}</p> <a href="${course.link}" class="btn">Start</a>`;
        container.appendChild(card);
    });
});