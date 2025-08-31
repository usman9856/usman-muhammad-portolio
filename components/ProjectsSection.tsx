"use client";
import React, { useState } from "react";
import ProjectCard from "./ui/ProjectCard";
import NeumorphicBox from "./ui/NeumorphicBox";
import { CATEGORIES, PROJECTS } from "../constants/projectConstant";


const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const filteredProjects =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);
  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold mb-2 text-center">Projects</h2>
        <div className="w-20 h-1 bg-blue-400 mx-auto mb-12"></div>
        <div className="flex justify-center mb-10 overflow-x-auto pb-2">
          <div className="flex gap-3">
            {CATEGORIES.map((category) => (
              <NeumorphicBox
                key={category.id}
                active={activeCategory === category.id}
                onClick={() => setActiveCategory(category.id)}
                className="px-4 py-2 whitespace-nowrap"
              >
                {category.name}
              </NeumorphicBox>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              tags={project.tags}
              liveLink={project.liveLink}
              githubLink={project.githubLink}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
export default ProjectsSection;
