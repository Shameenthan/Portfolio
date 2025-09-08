import React, { useState } from "react";
import { Container, Row, Col, Modal } from "react-bootstrap";
import Particle from "../Particle";

import imgWhatsApp2025 from "../../Images/WhatsApp Image 2025-08-26 at 23.01.49_bbf6f4f1.jpg";
import imgWA0038 from "../../Images/IMG-20250828-WA0038.jpg";
import imgWA0026 from "../../Images/IMG-20250827-WA0026.jpg";
import imgWA0039 from "../../Images/IMG-20250827-WA0039.jpg";
import imgWA0015 from "../../Images/IMG-20250828-WA0015.jpg";
import imgWA0027 from "../../Images/IMG-20250828-WA0027.jpg";
import imgWA0032 from "../../Images/IMG-20250828-WA0032.jpg";
import pdfFestival from "../Food Festival at SLIIT Northern Uni.pdf";

import "./Gallery.css";

function Gallery() {
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  const handleImageClick = (image) => {
    setSelectedImage(image);
    setShowModal(true);
  };

  const images = [ imgWhatsApp2025,imgWA0032 , imgWA0039, imgWA0015, imgWA0026,imgWA0027,imgWA0038 ];

  return (
    <section>
      <Container fluid className="gallery-section" id="gallery">
        <Particle />
        <Container>
          <h1 className="project-heading">
            My <strong className="purple">Gallery</strong>
          </h1>
          <p style={{ color: "white" }}>
            Here are some images from my projects and experiences.
          </p>

          <Row className="justify-content-center no-gutters">
            {images.map((image, index) => (
              <Col md={4} className="mb-4" key={index}>
                {image === pdfFestival ? (
                  <div
                    className="gallery-image"
                    onClick={() => handleImageClick(image)}
                    style={{ width: '100%', height: '200px', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                  >
                    <span>View Food Festival Report (PDF)</span>
                  </div>
                ) : (
                  <img
                    src={image}
                    alt={`Gallery ${index + 1}`}
                    className="img-fluid gallery-image"
                    onClick={() => handleImageClick(image)}
                    style={{ cursor: 'pointer' }}
                  />
                )}
              </Col>
            ))}
          </Row>
        </Container>
      </Container>

      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg" centered className="image-modal">
        <Modal.Header closeButton>
          <Modal.Title>Image Preview</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedImage && (
            selectedImage === pdfFestival ? (
              <iframe src={selectedImage} width="100%" height="500px" title="PDF Preview"></iframe>
            ) : (
              <img src={selectedImage} alt="Preview" className="img-fluid" />
            )
          )}
        </Modal.Body>
      </Modal>
    </section>
  );
}

export default Gallery;
