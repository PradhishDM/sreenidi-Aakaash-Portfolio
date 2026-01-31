import React from "react";
import styled from "styled-components";

const Card = styled.div`
  width: 650px;
  height: auto;
  min-height: 280px;
  background-color: ${({ theme }) => theme.card};
  border-radius: 12px;
  box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 14px;
  padding: 24px 28px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  transition: all 0.3s ease-in-out;
  border: 1px solid ${({ theme }) => theme.primary + 35};

  &:hover {
    box-shadow: 0px 8px 30px rgba(0, 0, 0, 0.25);
    border-color: ${({ theme }) => theme.primary};
  }

  @media only screen and (max-width: 768px) {
    width: 300px;
    padding: 16px;
    min-height: 200px;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 180px;
  background-color: ${({ theme }) => theme.white};
  border-radius: 10px;
  box-shadow: 0 0 16px 2px rgba(0, 0, 0, 0.3);
`;

const Tags = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 6px;
`;

const Tag = styled.span`
  font-size: 12px;
  font-weight: 500;
  color: ${({ theme }) => theme.primary};
  background-color: ${({ theme }) => theme.primary + 10};
  padding: 8px 16px;
  border-radius: 18px;
  border: 1px solid ${({ theme }) => theme.primary + 30};
`;

const Details = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 0px;
  padding: 0px 2px;
`;

const Title = styled.div`
  font-size: 26px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  overflow: hidden;
  display: -webkit-box;
  max-width: 100%;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 8px;
`;
const DescriptionBox = styled.div`
  font-size: 17px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_primary + 99};
  background-color: ${({ theme }) => theme.primary + 15};
  border-left: 5px solid ${({ theme }) => theme.primary};
  padding: 16px 20px;
  border-radius: 6px;
  width: 100%;
  display: flex;
  align-items: center;
`;
const ProjectCards = ({ project }) => {
  const points =
    project.description?.split(".").filter((p) => p.trim().length > 0) || [];

  return (
    <Card>
      {project.image && <Image src={project.image} />}
      <Details>
        <Title>{project.title}</Title>
        <Tags>
          {project.tags?.map((tag, index) => (
            <Tag>{tag}</Tag>
          ))}
        </Tags>
      </Details>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          marginTop: "10px",
        }}
      >
        {points.length > 0 ? (
          points.map((point, index) => (
            <DescriptionBox key={index}>{point.trim()}.</DescriptionBox>
          ))
        ) : (
          <DescriptionBox>{project.description}</DescriptionBox>
        )}
      </div>
    </Card>
  );
};

export default ProjectCards;
