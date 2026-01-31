import React from "react";
import {
  Container,
  Wrapper,
  Title,
  Marquee,
  MarqueeGroup,
} from "./ProjectsStyle";
import ProjectCard from "../Cards/ProjectCards";
import { projects } from "../../data/constants";

const Projects = () => {
  return (
    <Container id="projects">
      <Wrapper>
        <Title>Certifications</Title>

        <Marquee>
          <MarqueeGroup>
            {projects.map((project) => (
              <ProjectCard project={project} />
            ))}
            {projects.map((project) => (
              <ProjectCard project={project} />
            ))}
            {projects.map((project) => (
              <ProjectCard project={project} />
            ))}
          </MarqueeGroup>
          <MarqueeGroup aria-hidden="true">
            {projects.map((project) => (
              <ProjectCard project={project} />
            ))}
            {projects.map((project) => (
              <ProjectCard project={project} />
            ))}
            {projects.map((project) => (
              <ProjectCard project={project} />
            ))}
          </MarqueeGroup>
        </Marquee>
      </Wrapper>
    </Container>
  );
};

export default Projects;
