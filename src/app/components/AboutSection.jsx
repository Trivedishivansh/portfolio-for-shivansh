"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "./TabButton";

const TAB_DATA = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <ul className="list-disc pl-2">
        <li>Pyhton</li>
        <li>MERN stack</li>
        <li>Java</li>
        <li>AI/ML</li>
        <li>GenAi</li>
        <li>SQL</li>
        <li>DSA</li>
       
      </ul>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <ul className="list-disc pl-2">
        <li>̥Bachelor of Engineering in Information Technology</li>
        <li>KJIT-Savli (GTU)</li>
        <li>CGPA : 8.13</li>
      </ul>
    ),
  },
  {
    title: "Certifications",
    id: "certifications",
    content: (
      <ul className="list-disc pl-2">
        <li>Solved 200+ Data Structures & Algorithms problems on LeetCode and HackerRank</li>
        <li> Completed SAP Foundation Course.</li>
        <li> Participated in Odoo Hackathon and Adobe Hackathon, contributing to innovative
 solutions in team-based projects</li>
        
      </ul>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className="text-white" id="about">
      <div className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16">
        <Image src="/images/about-image.png" width={500} height={500} />
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <p className="text-base lg:text-lg">
           Hi, I’m Shivansh 👋, an aspiring Software Engineer with a love for creating impactful digital solutions. My journey in tech started with curiosity about how apps work, and over time it grew into a passion for coding, problem-solving, and building real-world projects. I’ve gained practical experience through internships and projects that sharpened my skills in web development, databases, and AI tools. When I’m not coding, I enjoy exploring tech trends, brainstorming new ideas, and working on side projects that challenge me.
          </p>
          <div className="flex flex-row justify-start mt-8">
            <TabButton
              selectTab={() => handleTabChange("skills")}
              active={tab === "skills"}
            >
              {" "}
              Skills{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("education")}
              active={tab === "education"}
            >
              {" "}
              Education{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("certifications")}
              active={tab === "certifications"}
            >
              {" "}
              Certifications{" "}
            </TabButton>
          </div>
          <div className="mt-8">
            {TAB_DATA.find((t) => t.id === tab).content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
