import React, { useEffect } from 'react';
import { Container, Row, Col, Card } from "react-bootstrap";
import AOS from "aos";
import "aos/dist/aos.css";


function Gallary() {
    useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div  style={{ backgroundColor: "#faeee1" }}>
       <div className="gallery-hero position-relative">
        <img
          src="https://5.imimg.com/data5/SELLER/Default/2023/11/359048951/UI/PO/UM/99564776/cafe-interior-design.jpg"
          alt="Cafe Gallery"
          className="w-100"
          style={{ maxHeight: "400px", objectFit: "cover" }}
        />
        <div className="hero-overlay d-flex align-items-center justify-content-center">
          <h1 className="text-start fw-bold display-4 " data-aos="zoom-in" >Our Gallery</h1>
        </div>
      </div>

      <Container className="py-5"  style={{ backgroundColor: "#faeee1" }}>
        <h2 className="fw-bold text-center mb-4" data-aos="fade-up">Memories from Our Café </h2>
        <Row className="g-4">
          <Col md={4} sm={6} xs={12} data-aos="fade-up" data-aos-delay="100">
            <Card className="shadow-sm border-0 gallery-card">
              <Card.Img
                src="https://fidelio.cafe/wp-content/uploads/2022/03/Benedetti-81-scaled.jpg"
                alt="Coffee Latte"
                className="gallery-img"
                 style={{ height: "250px", objectFit: "cover" }}
              />
            </Card>
          </Col>

          <Col md={4} sm={6} xs={12} data-aos="fade-up" data-aos-delay="200">
            <Card className="shadow-sm border-0 gallery-card">
              <Card.Img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF3TW3ulK0Pa4M66XS325ZQnsqWTu5aOwLHA&s"
                alt="Cafe Interior"
                className="gallery-img"
                 style={{ height: "250px", objectFit: "cover" }}
              />
            </Card>
          </Col>

          <Col md={4} sm={6} xs={12}  data-aos="fade-up" data-aos-delay="300">
            <Card className="shadow-sm border-0 gallery-card">
              <Card.Img
                src="https://tentrooftoprestrocafe.com/wp-content/uploads/2025/06/WhatsApp-Image-2023-05-07-at-17.17.13.jpeg"
                alt="Barista Making Coffee"
                className="gallery-img"
                 style={{ height: "250px", objectFit: "cover" }}
              />
            </Card>
          </Col>

          <Col md={4} sm={6} xs={12} data-aos="fade-up" data-aos-delay="400">
            <Card className="shadow-sm border-0 gallery-card">
              <Card.Img
                src="https://www.india.com/wp-content/uploads/2023/02/Valentines-Day-2023-Restaurant-Offers-Dine-At-These-Romantic-Restaurants-In-DelhiNCR.jpg"
                alt="Croissants & Coffee"
                className="gallery-img"
                 style={{ height: "250px", objectFit: "cover" }}
              />
            </Card>
          </Col>

          <Col md={4} sm={6} xs={12} data-aos="fade-up" data-aos-delay="500">
            <Card className="shadow-sm border-0 gallery-card">
              <Card.Img
                src="https://images.prestigeonline.com/wp-content/uploads/sites/8/2022/12/08160346/08.-Glitz-Glam-New-Year-Festivities-2022-2023-at-Shangri-La-Bangkok_NEXT2-Cafe%CC%81-1325x900.jpg"
                alt="Cafe Modern Interior"
                className="gallery-img"
                 style={{ height: "250px", objectFit: "cover" }}
              />
            </Card>
          </Col>

          <Col md={4} sm={6} xs={12} data-aos="fade-up" data-aos-delay="600">
            <Card className="shadow-sm border-0 gallery-card">
              <Card.Img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVojjRHRPr1yX_ZPYjt8rfdYeeQDXv0UtHWg&s"
                alt="Bakery Items"
                className="gallery-img"
                 style={{ height: "250px", objectFit: "cover" }}
              />
            </Card>
          </Col>
        </Row>
      </Container>

      
    </div>
  )
}

export default Gallary
