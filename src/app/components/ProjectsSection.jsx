"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const projectsData = [
  {
    id: 1,
    title: "GSAP-Awwwards-website",
    description: "An award-inspired interactive website built with GSAP, featuring smooth scroll-based animations, dynamic transitions, and a modern UI designed to deliver a premium, Awwwards-style user experience",
    image: "https://imgs.search.brave.com/0hwnlfQo61RQj4-r2p2zPvS84T7NgqBMdm8zb__3CNk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9vcnBl/dHJvbi5jb20vd3At/Y29udGVudC91cGxv/YWRzLzIwMjUvMDMv/U1BZTFQtTWlsay00/LTNmNmYwZGY2NTQy/NmE4ODEyNDEyYzBk/Yjk5N2U2OGEwLnBu/Zw",
    tag: ["All", "Web","Mobile"],
    gitUrl: "https://github.com/Trivedishivansh/GSAP-Awwwards-website?tab=readme-ov-file",
    previewUrl: "https://gsap-awwwards-website-flame.vercel.app/",
  },
  {
    id: 2,
    title: "AI-Invoice-Genrator",
    description: "An AI-powered invoice generator built using the MERN stack, enabling fast invoice creation, automated calculations, secure data storage, and a smooth, user-friendly experience..",
    image: "https://cdn.dribbble.com/userupload/8687486/file/original-313bc39c382333ba7b559020769ec1bc.png?format=webp&resize=400x300&vertical=center",
    tag: ["All", "Web","Mobile"],
    gitUrl: "https://github.com/Trivedishivansh/AI-Invoice-Genrator",
    previewUrl: "https://ai-invoice-genrator-mipq.vercel.app/",
  },

  {
    id: 3,
    title: "Story Telling animated website",
    description: "An immersive storytelling website featuring smooth animations, interactive transitions, and dynamic visuals that guide users through a narrative-driven, engaging digital experience.",
    image: "https://imgs.search.brave.com/pCrHjSbiZroVsdr7578sZNp-5uJfm7yXUGBic03Y28E/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9lbGVt/ZW50cy1yZXNpemVk/LmVudmF0b3VzZXJj/b250ZW50LmNvbS9l/bGVtZW50cy1jb3Zl/ci1pbWFnZXMvODll/ZWFjMDYtODE4Yy00/ZTFlLTljZmItMDFh/ZjA3YzZiYTIyP3c9/NDMzJmNmX2ZpdD1z/Y2FsZS1kb3duJnE9/ODUmZm9ybWF0PWF1/dG8mcz1lYzFhYmZi/YmQ5ZGRmZTlkYmY1/ZDQ2YmQ1ZjQwZjcz/YTdmMjQzZTllZTNj/OTY3NTQyZTVlNWE4/NWFkMzQ5NWI2",
    tag: ["All", "Mobile"],
    gitUrl: "https://github.com/Trivedishivansh/award-winning-website",
    previewUrl: "https://award-winning-website-self.vercel.app/",
  },
  {
    id: 4,
    title: "You-tube backend clone",
    description: "Authentication and CRUD operations",
    image: "/images/projects/5.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Trivedishivansh/Youtube-backend",
    previewUrl: "https://github.com/Trivedishivansh/Youtube-backend",
  },
  {
    id: 5,
    title: "Jarvis Voice Assistant (Python)",
    description: "A Python-based AI voice assistant that uses speech recognition and text-to-speech to execute commands, answer questions, and automate everyday tasks through voice interaction.",
    image: "https://imgs.search.brave.com/23RPJFw-IAzEQYkxUAAILm6FWIYw--uPtKqpXuqbH7Y/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly92b2lj/ZWJvdC5haS93cC1j/b250ZW50L3VwbG9h/ZHMvMjAyNC8wNi9k/YWxsZS0yMDI0LTA2/LTE4LTExLjUxLjU3/LWEtcm9ib3QtdGFr/aW5nLW9yZGVycy1h/dC1hLWhhbWJ1cmdl/ci1yZXN0YXVyYW50/LWRyaXZlLXRocnUt/ZHVyaW5nLWdvbGRl/bi1ob3VyLWxpZ2h0/aW5nLi10aGUtc2Nl/bmUtY2FwdHVyZXMt/dGhlLXdhcm0tc29m/dC1zdW5saWdodC1v/Zi10aGUtbGF0ZS1h/ZnRlcm5vLTMzNXgy/NTYuanBlZw",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Trivedishivansh/Jarvis-frontend",
    previewUrl: "https://github.com/Trivedishivansh/Jarvis-frontend",
  },
];

const ProjectsSection = () => {
  const [tag, setTag] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects">
      <h2 className="text-center text-4xl font-bold text-white mt-4 mb-8 md:mb-12">
        My Projects
      </h2>
      <div className="text-white flex flex-row justify-center items-center gap-2 py-6">
        <ProjectTag
          onClick={handleTagChange}
          name="All"
          isSelected={tag === "All"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Web"
          isSelected={tag === "Web"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Mobile"
          isSelected={tag === "Mobile"}
        />
      </div>
      <ul ref={ref} className="grid md:grid-cols-3 gap-8 md:gap-12">
        {filteredProjects.map((project, index) => (
          <motion.li
            key={index}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.4 }}
          >
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              gitUrl={project.gitUrl}
              previewUrl={project.previewUrl}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;
