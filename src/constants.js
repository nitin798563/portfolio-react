// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import djangoLogo from './assets/tech_logo/django.png';
import fastapiLogo from './assets/tech_logo/fastapi.png';

// Experience Section Logo's

 import YbiFoundationLogo from './assets/company_logo/Ybilogo.jpg';
 import kodrecLogo from './assets/company_logo/kodreclogo.png';



// Education Section Logo's
import vsgoilogo from './assets/education_logo/vsgoilogo.png';
import upboardLogo from './assets/education_logo/upboardlogo.jpg';


// Project Section Logo's
import socialmediaLogo from './assets/work_logo/social_media.png';
import aimedicalLogo from './assets/work_logo/ai_medical.png';
import ritzcraftLogo from './assets/work_logo/ritzcraft.png';
import weatherLogo from './assets/work_logo/weather.png';
import blogLogo from './assets/work_logo/blog.png';
import ThreeDmodelLogo from './assets/work_logo/3dmodel.png';


export const SkillsInfo = [
    {
        title: 'Frontend',
        skills: [
            { name: 'HTML', logo: htmlLogo },
            { name: 'CSS', logo: cssLogo },
            { name: 'JavaScript', logo: javascriptLogo },
            { name: 'React JS', logo: reactjsLogo },
          //  { name: 'Redux', logo: reduxLogo },
            { name: 'Next JS', logo: nextjsLogo },
            { name: 'Tailwind CSS', logo: tailwindcssLogo },
            { name: 'Bootstrap', logo: bootstrapLogo },
        ],
    },
    {
        title: 'Backend',
        skills: [
            { name: 'Django', logo: djangoLogo },
            { name: 'FastAPI', logo:fastapiLogo  },
           // { name: 'Springboot', logo: springbootLogo },
            { name: 'Node JS', logo: nodejsLogo },
            { name: 'Express JS', logo: expressjsLogo },
            { name: 'MySQL', logo: mysqlLogo },
            { name: 'MongoDB', logo: mongodbLogo },
            { name: 'PostgreSQL', logo: postgreLogo },
        ],
    },
    {
        title: 'Languages',
        skills: [
            { name: 'Python', logo: pythonLogo },
            { name: 'Java', logo: javaLogo },
            { name: 'JavaScript', logo: javascriptLogo },
            { name: 'TypeScript', logo: typescriptLogo },
        ],
    },
    {
        title: 'Tools',
        skills: [
            { name: 'Git', logo: gitLogo },
            { name: 'GitHub', logo: githubLogo },
            { name: 'VS Code', logo: vscodeLogo },
            { name: 'Postman', logo: postmanLogo },
            { name: 'Vercel', logo: vercelLogo },
            { name: 'Netlify', logo: netlifyLogo },
            { name: 'Figma', logo: figmaLogo },
        ],
    },
];

export const experiences = [
    {
        id: 0,
        img: kodrecLogo,
        role: "Intern - Software Develpoment",
        company: "Kodrec Technologies",
        date: "August 2025 - Present",
        desc: "Designed and optimized responsive user interfaces using React.js, integrated RESTful APIs to enhance application functionality and user experience, and migrated legacy projects from React.js to Next.js to improve performance, SEO, and maintainability. Additionally, developed and incorporated 3D assets using Blender, contributing to visually engaging and interactive UI components.",
        skills: [
            "HTML",
            "CSS",
            "JavaScript",
            "React JS",
            "TypeScript",
            "Node JS",
            "Tailwind CSS",
            "MongoDB",
            "Express JS",
            "Next Js",
        ],
    },
    {
        id: 1,
        img: YbiFoundationLogo,
        role: "Python Developer",
        company: "Ybi Foundation",
        date: "January 2025 - March 2025",
        desc: "Learned and applied core Python concepts, including data types, loops, functions, and file handling for automation and scripting tasks. Explored and utilized popular Python libraries such as NumPy, Pandas, and Matplotlib for data manipulation and visualization, and developed web applications using Django to build dynamic, database-driven projects.",
        skills: [
            "Python",
            "Django",
            "DRF",
            "HTML",
            "CSS",
            "MySQL",
        ],
    },
    
];

export const education = [
    {
        id: 0,
        img: vsgoilogo,
        school: "Dr. Virendra Swarup Memorial Trust Group of Institutions, Unnao",
        date: "June 2022 - Present",
        grade: "-",
        desc: "I am pursuing a B.Tech in Computer Science and Engineering from Dr. Virendra Swarup Memorial Trust Group of Institutions, Unnao, graduating in 2026. I have gained strong skills in programming, web development, and software engineering through courses like Data Structures, Algorithms, OOP, and DBMS, as well as participation in workshops and hackathons. My education has prepared me to tackle real-world tech challenges and build innovative solutions.",
        degree: "B.Tech - Computer Science and Engineering",
    },
    {
        id: 1,
        img: upboardLogo,
        school: "Brilliant Academy Inter College ,Unnao",
      //  date: "Sept 2018 - Aug 2021",
        grade: "84.00%",
        desc: "I completed my class 12 education from Brilliant Academy Inter College , Unnao, under the Uttar Pradesh board, where I studied Physics, Chemistry, and Mathematics (PCM).",
        degree: "Class 12 - PCM",
    },
    {
        id: 2,
        img: upboardLogo,
        school: "Brilliant Academic H S S A B Nagar , Unnao",
      //  date: "Apr 2015 - March 2016",
        grade: "87.83%",
        desc: "I completed my class 10 education from Brilliant Academic H S S A B Nagar , Unnao, under the Uttar Pradesh board, where I studied Science and Maths.",
        degree: "Class 10",
    },
];

 export const projects = [
        {
        id: 0,
        title: "Ritz Craft - Responsive Web Design",
        description:
            "A responsive web design project for “Ritz Craft” built using HTML5, CSS3, and Bootstrap 5. The layout is inspired by a provided Figma design and focuses on clean UI and mobile responsiveness..",
        image: ritzcraftLogo,
        tags: ["HTML", "CSS", "JavaScript","Bootstrap"],
        github: "https://github.com/nitin798563/ritz-craft-ui",
        webapp: "https://nitin798563.github.io/ritz-craft-ui/",
    },
    {
        id: 1,
        title: "Weather-Forecast-web-App",
        description:
            "A Django-based web application that fetches real-time weather data from APIs and displays dynamic weather reports using HTML and CSS.",
        image: weatherLogo,
        tags: ["Django", "HTML", "CSS"],
        github: "https://github.com/nitin798563/Weather-Forecast-web-App",
        webapp: "https://nitin6388.pythonanywhere.com/",
    },
    {
        id: 2,
        title: "Social Media   WebApp",
        description:
            "A static version of a social media website built with React. It showcases the UI and design of the platform, including posts, profiles, and navigation. Backend functionality will be added later.",
       image: socialmediaLogo,
        tags: [ "JavaScript", "React JS","Tailwind CSS", "HTML", "CSS"],
        github: "https://github.com/nitin798563/Social_Media_WebApp",
        webapp: "https://github.com/nitin798563/Social_Media_WebApp",
    },
    {
        id: 3,
        title: "AI-Medical Voice Assistant",
        description:
            "AI medical assistant platform with fully LLM-powered doctors. Start voice or chat consultations as AI doctors analyze symptoms, suggest treatments, and assist in decision-making. Built with Next.js, TypeScript, and OpenAI LLMs for an intelligent user experience.",
        image: aimedicalLogo,
        tags: ["React JS", "Next.js", "Prisma", "Open Ai", "LLM", "CSS", "Typescript"],
        github: "https://github.com/nitin798563/AI-Medical-Assistant",
        webapp: "https://github.com/nitin798563/AI-Medical-Assistant",
    },

    {
        id: 4,
        title: "Blog-Platform",
        description:
            "A blog platform where user can write their own topic and related content. This is done by using HTML, CSS and JavaScript.",
        image: blogLogo,
        tags: ["JavaScript", "HTML", "CSS"],
        github: "https://github.com/nitin798563/Blog-Platform",
        webapp: "https://nitin798563.github.io/Blog-Platform/",
    },
    {
        id: 5,
        title: "3D-Lipsing-Human-Model",
        description:
            "This project is a demo application that loads a 3D face model (with shape keys) created using KeenTools FaceBuilder in Blender, and controls lip-sync animation using Web Speech API (Text-to-Speech) in Google Chrome. It is built using Vite + React + Three.js + @react-three/fiber + @react-three/drei.",
        image: ThreeDmodelLogo,
        tags: ["React", "Tailwind CSS", "JavaScript", "Blender", "Three.js","keenTools FaceBuilder", "Web Speech API"],
        github: "https://github.com/nitin798563/3D-Lipsing-Human-Model",
        webapp: "https://github.com/nitin798563/3D-Lipsing-Human-Model",
    },
];  