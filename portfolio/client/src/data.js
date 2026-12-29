

export const profile = {
  name: ["Lokesh J"],
  role: "Full-stack developer",
  location: "Chennai, India",
  intro: "I build web apps with React, Node.js and MongoDB, from the first wireframe to the deployed API.",
  about: [
    "I'm a computer science graduate who likes turning messy ideas into small, dependable products.",
    "I care about readable code, accessible interfaces and apps that load fast on any phone.",
    "Outside of code I play cricket, read about product design and contribute to open source."
  ],
  stats: [
    { value: "5+", label: "projects built" },
    { value: "1 yrs", label: "hands-on experience" },
    { value: "MERN", label: "main stack" }
  ],
  email: "lokeshj022004@gmail.com",
  github: "https://github.com/Lokesh-max02",
  linkedin: "https://linkedin.com/in/lokesh-j",
  resume: "/resume.pdf"
};

export const skills = {
  Frontend: ["React", "JavaScript (ES6+)", "Tailwind CSS", "HTML5 & CSS3"],
  Backend: ["Node.js", "Express", "REST APIs", "JWT auth"],
  Database: ["MongoDB", "Mongoose", "MySQL basics"],
  Tools: ["Git & GitHub", "Postman", "VS Code", "Vite"]
};

export const projects = [
 
  {
    title: "AssetHub",
    summary: "Office Asset Management System.",
    details: "AssetFlow is an office asset management application designed to help organizations efficiently manage, track, and monitor their office equipment and resources. It provides a centralized platform to maintain asset records, manage asset assignments, and simplify day-to-day asset administration.",
    tech: ["React", "Tailwind CSS", "Express", "MongoDB"],
    demo: "https://assesthub-six.vercel.app/", code: "https://github.com/Lokesh-max02/Frontend/tree/main/JAVASCRIPT/files/assethub/assethub"
  },
  {
    title: "MechConnect",
    summary: "Online Vehicle Service & Mechanic Booking Platform.",
    details: "MechConnect is an online vehicle service booking platform that allows users to find and book mechanics for their vehicle repair and maintenance needs. It simplifies the process of connecting vehicle owners with mechanics through a user-friendly digital platform.",
    tech: ["React", "REST API", "Tailwind CSS"],
    demo: "https://frontend-jkbikes.vercel.app/", code: "https://github.com/Lokesh-max02/Frontend/tree/main/CSS/jkbikes/JKBikes"
  },
   {
    title: "Veyora",
    summary: " Smart Bike Ride Booking Platform.",
    details: "Veyora is a bike taxi booking platform prototype designed to provide users with a convenient and flexible way to book bike rides. Inspired by modern ride-hailing applications, it enables users to book rides, connect with riders, and manage their journeys through an intuitive interface.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    demo: "#", code: "https://github.com/Faitha-begam/veyora/tree/main/teamproject"
  }
  
];

export const experience = [
  { title: "Full-Stack Developer", place: "SLA Institute, Chennai", when: "2026 – Present", text: "Build and maintain React front ends and Express APIs for client projects." },
  { title: "Web Development Intern", place: "YardStick Solution, Coimbatore", when: "2025", text: "Shipped three features to production and fixed accessibility issues across the main site." },
  { title: "B.E. Computer Science", place: "Al-Ameen Engineering College, Tamil Nadu", when: "2022 – 2026", text: "Focused on web development, databases and data structures." }
];
