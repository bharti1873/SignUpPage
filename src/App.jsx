import React from "react";
import { Row, Col, Form, Button } from "react-bootstrap";
import logo from "./assets/logo.png"; 
import "./App.css"; 

function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0"
      }}
    >
      <div
        className="shadow d-flex flex-wrap"
        style={{
          backgroundColor: "#fff",
          borderRadius: "50px",
          overflow: "hidden",
          width: "90%",
          maxWidth: "1500px",
          minHeight: "600px",
          margin: "auto",
        }}
      >
        {/* Left Section */}
        <Col
          md={5}
          className="d-flex flex-column justify-content-between"
          style={{
            backgroundColor: "#084c3d",
            color: "#fff",
            paddingLeft: "60px", // Increased left margin
            paddingRight: "40px",
            paddingTop: "50px",
            paddingBottom: "50px",
          }}
        >
          {/* Logo at top */}
          <div style={{ marginBottom: "50px" }}>
            <img
              src={logo}
              alt="Logo"
              style={{ width: "200px", height: "100px" }}
            />
          </div>

          {/* Text at bottom */}
          <div>
            <h2
              style={{
                fontWeight: "bold",
                lineHeight: "1.5",
                color: "#f7cda9ff",
              }}
            >
              Say hello to global <br />
              food and beverage producers and suppliers, all in one place
            </h2>
          </div>
        </Col>

        {/* Right Section */}
        <Col
          md={7}
          className="d-flex justify-content-start align-items-center bg-white"
          style={{
            padding: "60px 30px",
          }}
        >
          <div style={{ width: "100%", maxWidth: "380px" }}>
            {/* Heading */}
            <h2 className="fw-bold mb-5" style={{ marginBottom: "70px" }}>
              Let’s get started <br /> with a few simple steps
            </h2>

            {/* Form */}
            <Form style={{ marginBottom: "70px" }}>
              {/* Email */}
              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold">Email</Form.Label>
                <Form.Control
                  type="email"
                  className="border-0 border-bottom border-dark shadow-none"
                  style={{ borderRadius: 0 }}
                />
              </Form.Group>

              {/* Full Name */}
              <Form.Group className="mb-4">
                <Form.Label className="fw-semibold">Full Name</Form.Label>
                <Form.Control
                  type="text"
                  className="border-0 border-bottom border-dark shadow-none"
                  style={{ borderRadius: 0 }}
                />
              </Form.Group>

              {/* Password */}
              <Form.Group className="mb-5">
                <Form.Label className="fw-semibold">Password</Form.Label>
                <Form.Control
                  type="password"
                  className="border-0 border-bottom border-dark shadow-none"
                  style={{ borderRadius: 0 }}
                />
              </Form.Group>

              {/* Sign Up Button */}
              <Button
                type="submit"
                className="w-100 py-3"
                style={{
                  backgroundColor: "#00C78E",
                  border: "none",
                  fontWeight: "600",
                  borderRadius: "15px",
                  marginBottom: "50px",
                }}
              >
                Sign up
              </Button>
            </Form>
            {/* Terms & Login */}
            <p className="text-muted" style={{ fontSize: "0.85rem" }}>
              By signing up, you agree to our{" "}
              <a href="#" className="text-decoration-none" style={{ textDecoration: "none" }}>
                Terms of Service
              </a>
              . <br />
              Already have an account?{" "}
              <a href="#" className="text-decoration-none">
                Log in
              </a>
            </p>
          </div>
        </Col>
      </div>
    </div>
  );
}

export default App;
