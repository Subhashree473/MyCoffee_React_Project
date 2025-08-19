import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, Button, Carousel, Image  } from "react-bootstrap";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";

import '../Pages/Home.css'
import Contact from "./Contact";

const testimonials = [
  {
    name: "Sarah Johnson",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Loved the French roast. Perfectly balanced and rich. Will order again!",
  },
  {
    name: "James Wilson",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
    text: "Great espresso blend! Smooth and bold flavor. Fast shipping too!",
  },
  {
    name: "Michael Brown",
    image: "https://randomuser.me/api/portraits/men/52.jpg",
    text: "Fantastic mocha flavor. Fresh and aromatic. Quick shipping!",
  },
  {
    name: "Emma Davis",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    text: "The cappuccino was amazing, smooth and flavorful. Highly recommend!",
  },
  {
    name: "David Smith",
    image: "https://randomuser.me/api/portraits/men/72.jpg",
    text: "Quick delivery and great packaging. Coffee tastes fantastic!",
  },
  {
    name: "Sophia Lee",
    image: "https://randomuser.me/api/portraits/women/55.jpg",
    text: "Latte was creamy and delicious. Customer service is excellent!",
  },
  {
    name: "Olivia Martinez",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    text: "The cold brew was refreshing and smooth. A perfect summer drink!",
  },
  {
    name: "Daniel Thompson",
    image: "https://randomuser.me/api/portraits/men/81.jpg",
    text: "Amazing quality beans! Brewed perfectly at home. Will reorder soon.",
  },
  {
    name: "Isabella White",
    image: "https://randomuser.me/api/portraits/women/70.jpg",
    text: "Espresso pods were strong and aromatic. Better than store-bought!",
  },
];

function Home() {
 const [itemsPerSlide, setItemsPerSlide] = useState(3);

  useEffect(() => {
    AOS.init({ duration: 1500, once: true, offset: 100 });

    const updateItemsPerSlide = () => {
      if (window.innerWidth < 576) {
        setItemsPerSlide(1);
      } else if (window.innerWidth < 992) {
        setItemsPerSlide(2); 
      } else {
        setItemsPerSlide(3); 
      }
    };

    updateItemsPerSlide();
    window.addEventListener("resize", updateItemsPerSlide);
    return () => window.removeEventListener("resize", updateItemsPerSlide);
  }, []);


  const chunkedTestimonials = [];
  for (let i = 0; i < testimonials.length; i += itemsPerSlide) {
    chunkedTestimonials.push(testimonials.slice(i, i + itemsPerSlide));
  }

  return (
    <>
        <section className="hero-section d-flex align-items-center text-white">
        <Container>
          <div className="hero-grid">
            <div className="hero-text d-flex flex-column justify-content-center">
              <p className="coffee-subtitle fw-bold text-warning mb-2">
                Best Coffee
              </p>
              <h1 className="coffee-title fw-bold mb-3">
                Make your day great with our <br /> special coffee!
              </h1>
              <p className="coffee-desc text-light mb-4">
                Welcome to our coffee paradise, where every bean tells <br />
                a story and every cup sparks joy.
              </p>
              <div className="d-flex gap-3 flex-wrap">
                <Button
                  variant="warning"
                  className="fw-semibold px-4 py-2 rounded-pill"
                >
                  Order Now
                </Button>
                <Button
                  variant="outline-light"
                  className="fw-semibold px-4 py-2 rounded-pill"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
      {/* -------------------------------About------------------------------------------ */}

      <section className="about-section">
      <Container>
        <div className="about-grid">
         
          <div className="about-image">
            <img
              src="https://media.istockphoto.com/id/178025732/photo/two-people-in-cafe-enjoying-the-meeting.jpg?s=612x612&w=0&k=20&c=TxyVFqMb2UuSo4RPye8HXHFvsmZYpdbkIfa3uyRjRvE="
              alt="Coffee lovers"
            />
          </div>

          <div className="about-content">
            <h2>ABOUT US</h2>
            <div className="underline"></div>
            <p>
              At Coffee House in Berndorf, Germany, we pride ourselves on being a 
              go-to destination for coffee lovers and conversation seekers alike. 
              We're dedicated to providing an exceptional coffee experience in a cozy 
              and inviting atmosphere, where guests can relax, unwind, and enjoy their 
              time in comfort.
            </p>

            <div className="social-icons">
              <FaFacebookF />
              <FaInstagram />
              <FaXTwitter />
            </div>
          </div>
        </div>
      </Container>
    </section>
    {/* -------------------------------------------OUR MENU------------------------------------------------------ */}
    
    <section className=" text-white py-5 Menu-Section ">
        <Container>
        <h2 className="text-center fw-bold mb-5" data-aos="fade-down">
            OUR MENU
            <div
            className="mx-auto mt-2 "
            style={{
                width: "60px",
                height: "4px",
                backgroundColor: "orange",
                borderRadius: "5px",
            }}
            ></div>
        </h2>


        <Row className="text-center mb-5">
            <Col md={4} className="mb-4" data-aos="zoom-in">
            <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLWk6vGlLrW688orgIX-r8IvuAztL-xx_fzg&s"
                alt="Hot Beverages"
                className="img-fluid mb-3 menu_image"
                
            />
            <h5 className="fw-bold">Hot Beverages</h5>
            <p>Wide range of steaming hot coffee to make you fresh and light.</p>
            </Col>

            <Col md={4} className="mb-4" data-aos="zoom-in" data-aos-delay="200">
            <img
                src="https://4.imimg.com/data4/OT/ED/MY-29564203/cold-beverages-500x500.jpg"
                alt="Cold Beverages"
                className="img-fluid mb-3 menu_image"
                
            />
            <h5 className="fw-bold">Cold Beverages</h5>
            <p>Creamy and frothy cold coffee to make you cool.</p>
            </Col>

            <Col md={4} className="mb-4" data-aos="zoom-in" data-aos-delay="400">
            <img
                src="https://media.istockphoto.com/id/1253521359/photo/summer-refreshing-drinks-with-ice.jpg?s=612x612&w=0&k=20&c=Od5r0o4xp4qlTUK9z0Oaa_OmGIMwfcRKrqWQudKOUJE="
                alt="Refreshment"
                className="img-fluid mb-3 menu_image"
                
            />
            <h5 className="fw-bold">Refreshment</h5>
            <p>Fruit and icy refreshing drink to make you feel fresh.</p>
            </Col>
        </Row>

        <Row className="text-center">
            <Col md={4} className="mb-4" data-aos="fade-up">
            <img
                src="https://b.zmtcdn.com/data/dish_photos/d44/227a35664fa7685de6255501451c1d44.png"
                alt="Special Combos"
                className="img-fluid mb-3 menu_image"
                
            />
            <h5 className="fw-bold">Special Combos</h5>
            <p>Your favorite eating and drinking combinations.</p>
            </Col>

            <Col md={4} className="mb-4" data-aos="fade-up" data-aos-delay="200">
            <img
                src="https://stordfkenticomedia.blob.core.windows.net/df-us/rms/media/recipesmedia/recipes/retail/x17/2003/feb/17244-caramel-topped-ice-cream-dessert-600x600.jpg?ext=.jpg"
                alt="Dessert"
                className="img-fluid mb-3 menu_image"

            />
            <h5 className="fw-bold">Dessert</h5>
            <p>Satiate your palate and take you on a culinary treat.</p>
            </Col>

            <Col md={4} className="mb-4" data-aos="fade-up" data-aos-delay="400">
            <img
                src="https://media.istockphoto.com/id/618630648/photo/homemade-cheese-smash-burger.jpg?s=612x612&w=0&k=20&c=OGgJ0M1_omgjTOrpz_uRt2S48BiHVUrGNg57Qc4ljuA="
                alt="Burger & French Fries"
                className="img-fluid mb-3 menu_image"
                
            />
            <h5 className="fw-bold">Burger & French Fries</h5>
            <p>Quick bites to satisfy your small size hunger.</p>
            </Col>
        </Row>
        </Container>
        </section>

    {/* ------------------------------ TESTIMONIALS--------------------------------------- */}
        <section className="py-5 bg-light">
      <Container>
      
        <h2
          className="text-center fw-bold mb-4"
          data-aos="fade-down"
          data-aos-delay="100"
        >
          TESTIMONIALS
          <div
            style={{
              width: "60px",
              height: "4px",
              backgroundColor: "orange",
              margin: "8px auto",
              borderRadius: "2px",
            }}
            data-aos="zoom-in"
            data-aos-delay="300"
          ></div>
        </h2>

        <Carousel
          indicators
          controls
          interval={4000}
          prevIcon={<span aria-hidden="true" className="carousel-control-prev-icon" />}
          nextIcon={<span aria-hidden="true" className="carousel-control-next-icon" />}
        >
          {chunkedTestimonials.map((group, idx) => (
            <Carousel.Item key={idx}>
              <Row className="justify-content-center text-center">
                {group.map((item, index) => (
                  <Col
                    md={12 / itemsPerSlide}
                    key={index}
                    className="mb-4"
                    data-aos="fade-up"
                    data-aos-delay={index * 200}
                  >
                    <Image
                      src={item.image}
                      roundedCircle
                      style={{
                        width: "150px",
                        height: "150px",
                        objectFit: "cover",
                      }}
                      className="mb-3 shadow"
                      data-aos="zoom-in"
                      data-aos-delay={index * 250}
                    />
                    <h5 className="fw-bold">{item.name}</h5>
                    <p className="fst-italic text-muted">"{item.text}"</p>
                  </Col>
                ))}
              </Row>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
    </section>

    {/* --------------------------------------GALLERY-------------------------------------------- */}
    <section>
         <Container className="my-5">
      <h2 className="text-center fw-bold mb-4">
        GALLERY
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

      <Row>
        <Col xs={12} sm={6} md={4} className="mb-4" data-aos="zoom-in">
          <Card className="shadow-sm border-0 rounded-3">
            <Card.Img
              variant="top"
              src="https://www.shutterstock.com/image-photo/white-cup-steaming-coffee-placed-600nw-2536026327.jpg"
              alt="Hot Coffee"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Card>
        </Col>

        <Col xs={12} sm={6} md={4} className="mb-4" data-aos="zoom-in" >
          <Card className="shadow-sm border-0 rounded-3">
            <Card.Img
              variant="top"
              src="https://myfoodbook.com.au/sites/default/files/styles/schema_img/public/recipe_photo/Eggs20151362_1.jpg"
              alt="Egg Breakfast"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Card>
        </Col>

        <Col xs={12} sm={6} md={4} className="mb-4" data-aos="zoom-in">
          <Card className="shadow-sm border-0 rounded-3">
            <Card.Img
              variant="top"
              src="https://images.stockcake.com/public/4/2/7/427bec7e-4bb1-40cc-97dd-f54b836175a2_large/colorful-fruit-smoothies-stockcake.jpg"
              alt="Fruit Smoothies"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Card>
        </Col>

        <Col xs={12} sm={6} md={4} className="mb-4" data-aos="zoom-in">
          <Card className="shadow-sm border-0 rounded-3">
            <Card.Img
              variant="top"
              src="https://www.hovis.co.uk/imagecache/8hu9shtwuq1y/7ivaCPLqzdTELy8BF7J9rY/442670d8662efad0bd814a58528c6057/hovis_eggy_bread-01.webp"
              alt="Tea and Bread"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Card>
        </Col>

        <Col xs={12} sm={6} md={4} className="mb-4" data-aos="zoom-in">
          <Card className="shadow-sm border-0 rounded-3">
            <Card.Img
              variant="top"
              src="https://delishglobe.com/wp-content/uploads/2024/09/Masala-dosa-1-500x500.png"
              alt="Masala Dosa"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Card>
        </Col>

        <Col xs={12} sm={6} md={4} className="mb-4" data-aos="zoom-in">
          <Card className="shadow-sm border-0 rounded-3">
            <Card.Img
              variant="top"
              src="https://t3.ftcdn.net/jpg/02/48/49/20/360_F_248492058_cc7wJFW2Tc5YDQ3tC3Aul5YnwQJacXi4.jpg"
              alt="Coffee and Croissant"
              style={{ height: "320px", objectFit: "cover" }}
            />
          </Card>
        </Col>
      </Row>
    </Container>
    </section>
        
        {/* --------------------------------CONTACT-------------------------------------- */}
        <Contact/>
    </>
  )
}

export default Home
