const courses = [
  {
    id: "html",
    title: "HTML Basics",
    description: "Learn the foundation of web development.",
    modules: [
      {
        title: "Introduction to HTML",
        lessons: [
          {
            id: "html-intro",
            title: "What is HTML?",
            content: "HTML stands for HyperText Markup Language. It's used to structure content on the web..."
          },
          {
            id: "html-tags",
            title: "HTML Tags and Elements",
            content: "Common tags include <p>, <h1>, <div>, and <a>. These help define paragraphs, headings, sections, and links..."
          }
        ],
        quiz: [
          {
            question: "What does HTML stand for?",
            options: ["Hyper Trainer Marking Language", "HyperText Markup Language", "HighText Machine Language"],
            answer: 1
          }
        ]
      },
      {
        title: "Advanced HTML",
        lessons: [
          {
            id: "html-forms",
            title: "Forms in HTML",
            content: "HTML forms allow users to input data. Use <form>, <input>, <textarea>, <button>..."
          },
          {
            id: "html-media",
            title: "Embedding Media",
            content: "To add video/audio, use <video>, <audio>, and <iframe> for YouTube embeds..."
          }
        ],
        quiz: [
          {
            question: "Which tag is used for forms?",
            options: ["<form>", "<input>", "<data>", "<textarea>"],
            answer: 0
          }
        ]
      }
    ]
  }
];
