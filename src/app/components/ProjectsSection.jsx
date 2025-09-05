"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const projectsData = [
  {
    id: 1,
    title: "Golf-Club-Website",
    description: "Developed a responsive website for managing golf club activities, membership, and events",
    image: "https://imgs.search.brave.com/wcNRrGNMFE7HBuXGbEVrS4ZzJkbchrA_0xyQtid-Ucg/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNjM2/MzI3NjAyL3Bob3Rv/L2dvbGYtY291cnNl/LndlYnA_YT0xJmI9/MSZzPTYxMng2MTIm/dz0wJms9MjAmYz13/UExtTEM1S0hvLUpk/Wm1pQXZUTi1kZ0NU/emZOOTlTcVJISUdE/a2pYSEFnPQ",
    tag: ["All", "Web"],
    gitUrl: "/",
    previewUrl: "https://trivedishivansh.github.io/Golf-club-website/",
  },
  {
    id: 2,
    title: "Voice-Based Email Genrator",
    description: "Developed a voice-controlled email application that enables users to compose, send, and manage emails through speech commands.",
    image: "https://imgs.search.brave.com/SDZMtWfMZSDb-ZSZ13yB2wpxgYOSdqTC6t8Cdy49lRQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9yZXNv/dXJjZS5mbGV4Y2xp/cC5jb20vcGFnZXMv/bGVhcm4tY2VudGVy/L3ZvaWNlbWFpbC1n/cmVldGluZy1nZW5l/cmF0b3IvZW50ZXIt/dGhlLXZvaWNlbWFp/bC1zY3JpcHQteW91/LXdhbnQtdG8tZ2Vu/ZXJhdGUud2VicA",
    tag: ["All", "Web"],
    gitUrl: "/",
    previewUrl: "https://trivedishivansh.github.io/voice-Base-Email-genrator/",
  },

  {
    id: 4,
    title: "Food Ordering Application",
    description: "A Food Ordering Website that allows users to browse menus, add items to their cart, and place orders seamlessly. Built with a focus on user-friendly design, secure checkout, and real-time order tracking, it ensures a smooth digital dining experience.",
    image: "/images/projects/4.png",
    tag: ["All", "Mobile"],
    gitUrl: "/",
    previewUrl: "/",
  },
  {
    id: 5,
    title: "You-tube backend clone",
    description: "Authentication and CRUD operations",
    image: "/images/projects/5.png",
    tag: ["All", "Web"],
    gitUrl: "https://github.com/Trivedishivansh/Youtube-backend",
    previewUrl: "https://github.com/Trivedishivansh/Youtube-backend",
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
