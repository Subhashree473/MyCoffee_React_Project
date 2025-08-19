import React from 'react';
import { Container, Row, Col, Card } from "react-bootstrap";

function About() {
  return (
    <>
     <div className="about-hero" >
        <img
          src="https://spacefreak.co.in/wp-content/uploads/2025/02/Restaurant-Interior-Design-Dwarka-Expressway-Delhi-1024x682.jpg"
          alt="Cafe Interior"
          className="w-100"
          style={{ maxHeight: "500px", objectFit: "cover" }}
        />
        <div className="hero-overlay d-flex align-items-center justify-content-center">
          <h1 className="text-white fw-bold display-4">About Our Café</h1>
        </div>
      </div>
    <div style={{ backgroundColor: "#faeee1" }}>
        <Container className="py-5" style={{ backgroundColor: "#faeee1" }}>
        <Row className="align-items-center">
          <Col md={6}>
            <img
              src="https://geometricarchitectinteriors.com/wp-content/uploads/2023/03/Restaurant-Interior-Design-1.jpg"
              alt="Cafe Atmosphere"
              className="img-fluid rounded shadow"
            />
          </Col>
          <Col md={6}>
            <h2 className="fw-bold mb-3">Welcome to Our Café</h2>
            <p>
              Our café is more than just a place to grab a cup of coffee – it’s
              a space to relax, connect, and experience flavors that warm your
              soul. From handcrafted brews to freshly baked treats, every detail
              is made with love.
            </p>
            <p>
              Whether you're here to catch up with friends, work in a cozy
              corner, or simply enjoy your “me-time,” we’ve designed this space
              with you in mind.
            </p>
          </Col>
        </Row>
      </Container>

      <Container fluid className="py-5 bg-light">
        <Row className="justify-content-center text-center">
          <Col md={8}>
            <h2 className="fw-bold mb-3">Our Story</h2>
            <p>
              Founded with a passion for great coffee and warm conversations, we
              started this café as a small dream that quickly grew into a
              community hub. Every cup tells a story of tradition, culture, and
              craftsmanship.
            </p>
          </Col>
        </Row>
      </Container>

      <Container className="py-5">
        <h2 className="fw-bold text-center mb-4">Why Choose Us?</h2>
        <Row className="gy-4">
          <Col md={4}>
            <Card className="h-100 text-center p-3 shadow-sm">
              <Card.Img
                variant="top"
                src="https://tastylicious.com/wp-content/uploads/2022/12/starbucks-barista-making-hot-latte-in-white-ceramic-mug-handcrafted-drink.jpg"
                className="rounded"
                 style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>Handcrafted Beverages</Card.Title>
                <Card.Text>
                  Every cup is brewed with precision and love to ensure the best
                  taste and quality.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 text-center p-3 shadow-sm">
              <Card.Img
                variant="top"
                src="https://srihm.edu.in/wp-content/uploads/2024/07/IMG-20240327-WA0023-1-954x1024.jpg"
                className="rounded"
                 style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>Freshly Baked Treats</Card.Title>
                <Card.Text>
                  From croissants to muffins, enjoy freshly baked goodies every
                  single day.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 text-center p-3 shadow-sm">
              <Card.Img
                variant="top"
                src="https://cdn.pixabay.com/video/2024/02/25/201947-916877801_tiny.jpg"
                className="rounded"
                 style={{ height: "250px", objectFit: "cover" }}
              />
              <Card.Body>
                <Card.Title>Cozy Ambiance</Card.Title>
                <Card.Text>
                  A perfect blend of comfort and style – your happy spot for
                  work or leisure.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      <Container fluid className="py-5 text-white text-center" style={{ backgroundColor: "#3c0d16" }}>
        <h2 className="fw-bold mb-3">Join Us Today</h2>
        <p className="mb-0">
          Step in, sip your favorite brew, and make memories with us. We can’t
          wait to serve you! ☕
        </p>
      </Container>
    </div>
      
    </>
  )
}

export default About
