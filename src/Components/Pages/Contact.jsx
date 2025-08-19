import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaClock, FaGlobe } from "react-icons/fa";

function Contact() {
  return (
    <>
        <Container className="my-5">
      
      <h2 className="text-center fw-bold mb-4">
        CONTACT US
        <div
          style={{
            width: "60px",
            height: "4px",
            backgroundColor: "#f8b400",
            margin: "8px auto",
            borderRadius: "2px",
          }}
        ></div>
      </h2>

      <Row className="align-items-start">
    
        <Col md={6} className="mb-4">
          <p><FaMapMarkerAlt className="me-2" /> 123  Bhubaneswer, Bhubaneswer, 751001</p>
          <p><FaEnvelope className="me-2" /> cafe@dcafeshop.com</p>
          <p><FaPhone className="me-2" /> (123) 456-78909</p>
          <p><FaClock className="me-2" /> Monday - Friday: 9:00 AM - 5:00 PM</p>
          <p><FaClock className="me-2" /> Saturday: 10:00 AM - 3:00 PM</p>
          <p><FaClock className="me-2" /> Sunday: Closed</p>
          <p><FaGlobe className="me-2" /> www.dcafe.com</p>
        </Col>

        {/* Right Side - Contact Form */}
        <Col md={6}>
          <Form>
            <Form.Group className="mb-3" controlId="formName">
              <Form.Control type="text" placeholder="Your name" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Control type="email" placeholder="Your email" />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formMessage">
              <Form.Control as="textarea" rows={4} placeholder="Your message" />
            </Form.Group>

            <Button
              type="submit"
              style={{
                backgroundColor: "#4b1c1c",
                border: "none",
                borderRadius: "20px",
                padding: "10px 30px",
              }}
            >
              Submit
            </Button>
          </Form>
        </Col>
      </Row>
    </Container>
    </>
  )
}

export default Contact
