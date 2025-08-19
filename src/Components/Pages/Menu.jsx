import React, { useEffect } from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import AOS from "aos";
import "aos/dist/aos.css";
import '../Pages/Menu.css';

function Menu() {
     useEffect(() => {
    AOS.init({ duration: 2000, once: true });
  }, []);

  return (
    <>
    <section style={{ backgroundColor: "#faeee1", padding: "50px 0" }}>
      <Container>
          <div className="text-center mb-5" data-aos="fade-up">
            <h2 className="fw-bold">Our Menu</h2>
            <p>
              From consulting and strategy development to implementation <br />
              and support, our comprehensive services can help your business thrive.
            </p>
          </div>

          <Row className="gy-4 justify-content-center">
            <Col md={4} lg={3} data-aos="zoom-in">
              <h4 className="fw-bold text-center">TEA</h4>
              <p className="text-center">Kadak Chai - ₹ 29 <br /> Adrak Chai - ₹ 25</p>
              <Card className="shadow-sm border-0">
                <Card.Img
                  variant="top"
                  src="https://namhah.com/wp-content/uploads/2023/03/Untitled-design-2.jpg"
                  alt="Tea"
                  style={{ borderRadius: "12px" }}
                />
              </Card>
            </Col>

            <Col md={4} lg={4} data-aos="zoom-in" data-aos-delay="100">
              <h4 className="fw-bold text-center">FRAPPUCCINO</h4>
              <p className="text-center">
                Apple Milk Shake - ₹85 <br />
                Vanilla Shake - ₹95 <br />
                Oreo Shake - ₹105 <br />
                Chocolate Shake - ₹105 <br />
                Mango Frappe - ₹115 <br />
                Strawberry Shake - ₹115 <br />
                Kit Kat Shake - ₹115 <br />
                Brownie Shake - ₹125
              </p>
              <Card className="shadow-sm border-0">
                <Card.Img
                  variant="top"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgYQ2AtHhy4J3wq8VPMC8ezsdSVc0HE5C4wA&s"
                  alt="Frappuccino"
                  style={{ borderRadius: "12px" }}
                />
              </Card>
            </Col>

            <Col md={4} lg={3} data-aos="zoom-in" data-aos-delay="200">
              <h4 className="fw-bold text-center">ICE TEA</h4>
              <p className="text-center">
                Lemon Tea - ₹65 <br /> Peach Ice Tea - ₹65
              </p>
              <Card className="shadow-sm border-0">
                <Card.Img
                  variant="top"
                  src="https://media.istockphoto.com/id/1401730890/photo/pitcher-of-cold-ice-tea-with-rural-summer-background.jpg?s=612x612&w=0&k=20&c=VJzr4VCSJR5yXxZaBUvUv2ltrntv3i6r08UBf4Oooc4="
                  alt="Ice Tea"
                  style={{ borderRadius: "12px" }}
                />
              </Card>
            </Col>

            <Col md={4} lg={3} data-aos="fade-up" data-aos-delay="300">
              <h4 className="fw-bold text-center">COLD COFFEE</h4>
              <p className="text-center">
                Signature Coffee - ₹105 <br />
                Café Frappé - ₹95 <br />
                Hazelnut Frappe - ₹115 <br />
                Choco Frappe - ₹115 <br />
                Devil's Own - ₹115
              </p>
              <Card className="shadow-sm border-0">
                <Card.Img
                  variant="top"
                  src="https://4.imimg.com/data4/OT/ED/MY-29564203/cold-beverages-500x500.jpg"
                  alt="Cold Coffee"
                  style={{ borderRadius: "12px" }}
                />
              </Card>
            </Col>

            <Col md={4} lg={3} data-aos="fade-up" data-aos-delay="400">
              <h4 className="fw-bold text-center">MOCKTAIL</h4>
              <p className="text-center">
                Jaljeera Soda - ₹39 <br />
                Classic Lemonade - ₹49 <br />
                Blue Lagoon - ₹79 <br />
                Mint Mojito - ₹79 <br />
                Lovely Sunrise - ₹79
              </p>
              <Card className="shadow-sm border-0">
                <Card.Img
                  variant="top"
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyPw8cU6n1tp2NyZ_FNYj98DouEO7A8PhkBg&s"
                  alt="Mocktail"
                  style={{ borderRadius: "12px" }}
                />
              </Card>
            </Col>
          </Row>
        </Container>

        {/* -------------------------------------------------------------- */}
        <Container fluid className="menu-container py-4">
          <Row className="justify-content-center">
            <Col md={4} className="text-center menu-col" data-aos="flip-left">
              <img
                src="https://t3.ftcdn.net/jpg/06/04/76/86/360_F_604768628_iwNfuszjXEGeTM8V5av4yjzklUhcASHS.jpg"
                alt="Maggie"
                className="menu-img"
              />
              <h3 className="menu-title">MAGGIE</h3>
              <p>Masala Maggie – ₹65</p>
              <p>Cheese Maggie – ₹75</p>
              <p>Corn Maggie – ₹75</p>
              <p>Paneer Maggie – ₹85</p>
              <p>Mushroom Maggie – ₹85</p>
            </Col>

            <Col md={4} className="text-center menu-col" data-aos="flip-left" data-aos-delay="100">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjJxuwGBdSjjXKxurRa5ashgazAO6EvA0iW16xEkxsK4lw6hsmJ1p04ZZBsdjMbWid0Is&usqp=CAU"
                alt="Hot Coffee"
                className="menu-img"
              />
              <h3 className="menu-title">HOT COFFEE</h3>
              <p>Filter Coffee – ₹55</p>
              <p>Black Coffee – ₹55</p>
              <p>Cappuccino – ₹75</p>
              <p>Hot Velvet Coffee – ₹75</p>
              <p>Hot Chocolate – ₹75</p>
              <p>Cafe Latte – ₹79</p>
              <p>Hazelnut Cappuccino – ₹85</p>
              <p>Cafe Mocha – ₹85</p>
            </Col>

            <Col md={4} className="text-center menu-col" data-aos="flip-left" data-aos-delay="200">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQl0BL9ogn2EKKB8qI_IbMFhyOrx30ugtIBOg&s"
                alt="Sundaes"
                className="menu-img"
              />
              <h3 className="menu-title">SUNDAES</h3>
              <p>Fruit Salad with Ice Cream – ₹105</p>
              <p>Sizzling Brownie Sundae – ₹109</p>
              <p>Death by Chocolate – ₹115</p>
              <p>Caramel Sundae – ₹125</p>
              <p>Merryberry Sundae – ₹135</p>
              <p>Classic Brownie Sundae – ₹149</p>
            </Col>

            <Col md={4} className="text-center menu-col" data-aos="fade-up">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfh6_o0gtiy1jdCpHmAltGGTYdcME-wVLjRw&s"
                alt="Body Cooler"
                className="menu-img"
              />
              <h3 className="menu-title">BODY COOLER</h3>
              <p>Guava Soda – ₹59</p>
              <p>Lychee Cooler – ₹65</p>
              <p>Mint Time Crusher – ₹65</p>
            </Col>

            <Col md={4} className="text-center menu-col" data-aos="fade-up" data-aos-delay="100">
              <img
                src="https://www.thedeliciouscrescent.com/wp-content/uploads/2020/02/Falooda-Square.jpg"
                alt="Falooda"
                className="menu-img"
              />
              <h3 className="menu-title">FALOODA</h3>
              <p>Chandni Chowk Falooda – ₹85</p>
              <p>Rabdi Falooda – ₹105</p>
            </Col>

            <Col md={4} className="text-center menu-col" data-aos="fade-up" data-aos-delay="200">
              <img
                src="https://www.recipetineats.com/tachyon/2022/09/Fries-with-rosemary-salt_1.jpg"
                alt="Fries"
                className="menu-img"
              />
              <h3 className="menu-title">FRIES</h3>
              <p>French Fries – ₹65</p>
              <p>Chilli Garlic Balls – ₹75</p>
              <p>Veg Finger – ₹75</p>
              <p>Cheese Balls (6 pcs) – ₹75</p>
            </Col>
          </Row>
        </Container>

    {/* -------------------------------------------------------------------------------- */}
     <Container fluid className="menu-container py-5">
      <Row className="justify-content-center align-items-center">
        <Col md={6} lg={5} className="text-center" data-aos="fade-right">
          <img
            src="https://foodal.com/wp-content/uploads/2022/08/Sprouts-Avocado-and-Cheddar-Sandwiches-Recipe.jpg"
            alt="Sandwich"
            className="menu-img"
          />
        </Col>
        <Col md={6} lg={5} className="text-center" data-aos="fade-left">
          <h3 className="menu-title">SANDWICH</h3>
          <p>Grill Veg Sandwich – ₹75</p>
          <p>Schezwan Veg Sandwich – ₹79</p>
          <p>Sweetcorn Sandwich – ₹85</p>
          <p>Paneer Sandwich – ₹105</p>
          <p>Mushroom Sandwich – ₹105</p>
          <p>Jumbo Sandwich – ₹139</p>
        </Col>
      </Row>

      <Row className="justify-content-center align-items-center flex-row-reverse mt-5">
     
        <Col md={6} lg={5} className="text-center" data-aos="fade-left">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuoa29yHb4iGusdybsaQq8yqpRBBf0-zz1hg&s"
            alt="Burger"
            className="menu-img"
          />
        </Col>
        <Col md={6} lg={5} className="text-center" data-aos="fade-right">
          <h3 className="menu-title">BURGER</h3>
          <p>Veg Burger – ₹85</p>
          <p>Paneer Burger – ₹105</p>
          <p>Mushroom Burger – ₹105</p>
          <p>Maharaja Burger – ₹139</p>
        </Col>
      </Row>

      <Row className="justify-content-center align-items-center mt-5">
      
        <Col md={6} lg={5} className="text-center" data-aos="fade-right">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTezyrA_N_lckdJevXo2NVQoHDRP3vm9pYCw&s"
            alt="Pizza"
            className="menu-img"
          />
        </Col>
        <Col md={6} lg={5} className="text-center" data-aos="fade-left">
          <h3 className="menu-title">PIZZA</h3>
          <p>Sweet Corn Matka Pizza – ₹85</p>
          <p>Mushroom Matka Pizza – ₹105</p>
          <p>Paneer Matka Pizza – ₹105</p>
          <p>Mix Matka Pizza – ₹115</p>
        </Col>
      </Row>

      <Row className="justify-content-center align-items-center mt-5">
       
        <Col md={6} lg={5} className="text-center" data-aos="fade-right">
          <h3 className="menu-title">GARLIC BREAD</h3>
          <p>Classic Garlic Bread – ₹65</p>
          <p>Peri Peri Garlic Bread – ₹75</p>
          <p>Oregano Garlic Bread – ₹75</p>
          <p>Cheese Garlic Bread – ₹85</p>
          <p>Panner Garlic Bread – ₹95</p>
        </Col>
        <Col md={6} lg={5} className="text-center" data-aos="fade-left">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv6W29seecWYmEGV0Q-LaiYtLzQ6130GA-4g&s"
            alt="GARLIC BREAD"
            className="menu-img"
          />
        </Col>
      </Row>
    </Container>

    </section>
    </>
  )
}

export default Menu
