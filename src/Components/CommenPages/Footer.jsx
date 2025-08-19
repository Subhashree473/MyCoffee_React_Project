import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";


import '../CommenPages/Footer.css'

function Footer() {
  return (
    <>
       <footer
      style={{
        backgroundColor: "#4b1c1c", 
        color: "#fff",
        padding: "40px 0",
        marginTop: "50px",
      }}
    >
      <Container>
        <Row>
          
          <Col md={4} className="mb-4">
            <h5 className="fw-bold mb-3">Our dCafe</h5>
            <p>
              <FaMapMarkerAlt className="me-2" /> 123  Bhubaneswer,
              Bhubaneswer, 751001
            </p>
            <p>
              <FaPhone className="me-2" /> (123) 456-7890009
            </p>
            <p>
              <FaEnvelope className="me-2" /> cafe@dcafeshop.com
            </p>
          </Col>

          <Col md={4} className="mb-4">
            <h5 className="fw-bold mb-3">Opening Hours</h5>
            <p>Mon - Fri: 9:00 AM - 8:00 PM</p>
            <p>Saturday: 10:00 AM - 6:00 PM</p>
            <p>Sunday: 9:00 AM - 8:00 PM</p>
          </Col>

          <Col md={4} className="mb-4">
            <h5 className="fw-bold mb-3">Find Us</h5>
            <div
              style={{
                width: "100%",
                height: "300px",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <iframe
                title="Cafe Location"
                src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d20504.154519545413!2d85.82397116560051!3d20.29482860504803!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1755517835913!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
              
            </div>
          </Col>
        </Row>

        <Row className="mt-4 text-center">
          <Col>
            <div className="mb-2">
              <a href="#" className="social-icon me-3">
                <FaFacebook />
              </a>
              <a href="#" className="social-icon me-3">
                <FaInstagram />
              </a>
              <a href="#" className="social-icon">
                <FaTwitter />
              </a>
            </div>
            <p className="mb-0">
              &copy; {new Date().getFullYear()} Cafe Shop | All Rights Reserved
            </p>
          </Col>
        </Row>
      </Container>
    </footer> 
    </>
  )
}

export default Footer
