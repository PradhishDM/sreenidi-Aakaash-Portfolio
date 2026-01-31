import React from "react";
import styled, { keyframes } from "styled-components";
import { Bio } from "../../data/constants";
import EmailIcon from "@mui/icons-material/Email";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  z-index: 1;
  align-items: center;
  @media (max-width: 960px) {
    padding: 0px;
  }
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1350px;
  padding: 0px 0px 80px 0px;
  gap: 12px;
  @media (max-width: 960px) {
    flex-direction: column;
  }
`;

const Title = styled.div`
  font-size: 42px;
  text-align: center;
  font-weight: 600;
  margin-top: 20px;
  color: ${({ theme }) => theme.text_primary};
  @media (max-width: 768px) {
    margin-top: 12px;
    font-size: 32px;
  }
`;

const Desc = styled.div`
  font-size: 18px;
  text-align: center;
  max-width: 600px;
  color: ${({ theme }) => theme.text_secondary};
  @media (max-width: 768px) {
    margin-top: 12px;
    font-size: 16px;
  }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const ContactContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 30px;
  flex-wrap: wrap;
  margin-top: 40px;
  width: 100%;
`;

const ContactCard = styled.a`
  width: 280px;
  height: 200px;
  background-color: ${({ theme }) => theme.card};
  border-radius: 16px;
  box-shadow: rgba(23, 92, 230, 0.15) 0px 4px 24px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 16px;
  text-decoration: none;
  transition: all 0.3s ease-in-out;
  cursor: pointer;
  border: 0.1px solid ${({ theme }) => theme.primary + 50};
  animation: ${float} 3s ease-in-out infinite;

  &:hover {
    transform: translateY(-12px);
    box-shadow: 0px 0px 20px rgba(0, 0, 0, 0.2);
    border: 1px solid ${({ theme }) => theme.primary};
  }

  &:nth-child(2) {
    animation-delay: 0.2s;
  }
  &:nth-child(3) {
    animation-delay: 0.4s;
  }
  &:nth-child(4) {
    animation-delay: 0.6s;
  }
`;

const IconWrapper = styled.div`
  font-size: 3rem;
  color: ${({ theme }) => theme.primary};
`;

const ContactResult = styled.div`
  font-size: 22px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const ContactValue = styled.div`
  font-size: 14px;
  text-align: center;
  color: ${({ theme }) => theme.text_secondary};
  padding: 0 10px;
`;

const Contact = () => {
  return (
    <Container id="contact">
      <Wrapper>
        <Title>Contact</Title>
        <Desc>
          Feel free to reach out to me for any questions or opportunities!
        </Desc>
        <ContactContainer>
          <ContactCard href={`mailto:${Bio.contact.email}`}>
            <IconWrapper>
              <EmailIcon sx={{ fontSize: 40 }} />
            </IconWrapper>
            <ContactResult>Email</ContactResult>
            <ContactValue>{Bio.contact.email}</ContactValue>
          </ContactCard>
          <ContactCard href={Bio.linkedin} target="_blank">
            <IconWrapper>
              <LinkedInIcon sx={{ fontSize: 40 }} />
            </IconWrapper>
            <ContactResult>LinkedIn</ContactResult>
            <ContactValue>Connect with me</ContactValue>
          </ContactCard>
          {Bio.contact.phone && (
            <ContactCard href={`tel:${Bio.contact.phone}`}>
              <IconWrapper>
                <PhoneIcon sx={{ fontSize: 40 }} />
              </IconWrapper>
              <ContactResult>Phone</ContactResult>
              <ContactValue>{Bio.contact.phone}</ContactValue>
            </ContactCard>
          )}
          {Bio.contact.location && (
            <ContactCard as="div" style={{ cursor: "default" }}>
              <IconWrapper>
                <LocationOnIcon sx={{ fontSize: 40 }} />
              </IconWrapper>
              <ContactResult>Location</ContactResult>
              <ContactValue>{Bio.contact.location}</ContactValue>
            </ContactCard>
          )}
        </ContactContainer>
      </Wrapper>
    </Container>
  );
};

export default Contact;
