import React from "react";
import styled from "styled-components";

const Page = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #0f172a;
`;

const Container = styled.div`
  text-align: center;
  color: white;
`;

const StatusCode = styled.div`
  font-size: 72px;
  font-weight: 700;
  color: #38bdf8;
  margin-bottom: 16px;
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: 600;
  margin-bottom: 12px;
  color: white;
`;

const SubTitle = styled.p`
  font-size: 16px;
  color: #94a3b8;
  margin-bottom: 32px;
`;

const Button = styled.button`
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  background: #38bdf8;
  color: #020617;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #0ea5e9;
  }
`;

export default function AccessDenied() {
  const handleGoBack = () => {
    window.history.back();
  };

  return (
    <Page>
      <Container>
        <StatusCode>403</StatusCode>
        <Title>Access Denied</Title>
        <SubTitle>Sorry, you don't have access to this page.</SubTitle>
        <Button onClick={handleGoBack}>Go Back</Button>
      </Container>
    </Page>
  );
}
