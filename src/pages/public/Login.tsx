import React, { useState } from "react";
import { useDispatch } from "react-redux";
import styled from "styled-components";
import { loginHandler } from "../../store/authentication/authentication";
import { useNavigate } from "react-router";
import type { RolesAndPrivilegeRegistry } from "../../privilege/utils /privilege-config";

const Page = styled.div`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #0f172a;
`;

const Card = styled.div`
  background: #020617;
  padding: 32px;
  border-radius: 12px;
  width: 100%;
  max-width: 360px;
  box-shadow: 0 0 0 1px #1e293b;
`;

const Title = styled.h1`
  color: white;
  font-size: 22px;
  margin-bottom: 24px;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #1e293b;
  background: #020617;
  color: white;
  outline: none;
  margin-bottom: 16px;

  &:focus {
    border-color: #38bdf8;
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: none;
  background: #38bdf8;
  color: #020617;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: #0ea5e9;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const Error = styled.div`
  color: #f87171;
  font-size: 14px;
  margin-bottom: 12px;
`;

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const pageNavigate = useNavigate();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const userAuth = {
      authToken: "randomtoken",
      user: { id: email },
      privilege: [
        "VIEW_DASHBOARD",
        "VIEW_ORDERS",
        "VIEW_AR_AGING",
      ] as RolesAndPrivilegeRegistry[],
    };
    dispatch(loginHandler(userAuth));
    sessionStorage.setItem("auth-user", JSON.stringify(userAuth));

    pageNavigate("/");
  };

  return (
    <Page>
      <Card>
        <Title>Login</Title>

        {error && <Error>{error}</Error>}

        <form onSubmit={handleSubmit}>
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </Button>
        </form>
      </Card>
    </Page>
  );
}
