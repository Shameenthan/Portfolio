import React, { useRef, useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import html2canvas from "html2canvas";
import meImage from "../../Assets/me.jpg";

const ProfessionalSkills = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const skillsRef = useRef(null);
  
  const professionalSkills = [
    {
      title: "Professional Skills",
      description: "I possess comprehensive expertise in modern web development, specializing in both frontend and backend technologies. My skills include working with various frameworks, database management, and version control systems to create efficient digital solutions.",
      skills: ["React.js", "JavaScript", "PHP", "MySQL", "HTML/CSS", "Git Version Control"],
      image: `https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=180&fit=crop`
    },
    {
      title: "Employability Skills",
      description: "I demonstrate strong adaptability and problem-solving capabilities in dynamic work environments. My continuous learning mindset allows me to quickly acquire new skills and respond effectively to evolving workplace challenges.",
      skills: ["Problem Solving", "Critical Thinking", "Adaptability", "Time Management", "Continuous Learning"],
      image: `https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=300&h=180&fit=crop`
    },
    {
      title: "Values, Beliefs & Character",
      description: "My professional conduct is guided by a strong ethical foundation and core values. I prioritize integrity, reliability, and respect in all interactions, ensuring trustworthy and collaborative working relationships.",
      skills: ["Integrity", "Reliability", "Teamwork", "Respect", "Professional Ethics"],
      image: `https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=300&h=180&fit=crop`
    },
    {
      title: "CV Writing",
      description: "I excel at crafting compelling resumes that effectively highlight professional achievements. My approach focuses on clear communication and strategic presentation of skills to maximize career opportunities.",
      skills: ["Professional Formatting", "Achievement-Oriented", "Keyword Optimization", "Clear Communication"],
      image: `https://images.unsplash.com/photo-1542435503-956c469947f6?w=300&h=180&fit=crop`
    },
    {
      title: "Interview Manners",
      description: "I maintain professional interview etiquette through appropriate presentation and effective communication. My approach combines confident articulation with active listening to create positive engagement with potential employers.",
      skills: ["Professional Appearance", "Active Listening", "Confident Communication", "Follow-up Etiquette"],
      image: `https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=300&h=180&fit=crop`
    },
    {
      title: "Team & Leadership",
      description: "I effectively collaborate within teams while demonstrating natural leadership qualities. My strengths include conflict resolution, mentoring colleagues, and motivating groups toward shared objectives.",
      skills: ["Team Collaboration", "Conflict Resolution", "Mentoring", "Goal Setting", "Motivation"],
      image: `https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=300&h=180&fit=crop`
    }
  ];

  const generateSkillsImage = async () => {
    if (!skillsRef.current) return;
    
    setIsGenerating(true);
    
    try {
      const canvas = await html2canvas(skillsRef.current, {
        backgroundColor: '#0d0d0d',
        scale: 2,
        useCORS: true
      });
      
      const link = document.createElement('a');
      link.download = 'professional-skills.png';
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error('Error generating image:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Container fluid className="py-5" style={{ backgroundColor: '#0d0d0d', minHeight: '100vh' }}>
      <Container>
        <div className="text-center mb-5">
          <img src={meImage} alt="About me" className="img-fluid" style={{ maxHeight: "450px" }} />
        </div>
        <Row className="justify-content-center mb-5">
          <Col md={8} className="text-center">
            <h1 className="text-white mb-3">Professional <span style={{ color: '#8A2BE2' }}>Skillset</span></h1>
            <p className="text-light">Comprehensive overview of professional competencies and development areas</p>
          </Col>
        </Row>
        
        <div className="text-center mb-4">
          <Button 
            onClick={generateSkillsImage} 
            disabled={isGenerating}
            style={{ 
              backgroundColor: isGenerating ? '#6c5673' : '#8A2BE2', 
              border: 'none',
              padding: '10px 24px',
              borderRadius: '30px',
              fontWeight: '600'
            }}
          >
            {isGenerating ? 'Generating Image...' : 'Download Skills Image'}
          </Button>
        </div>
        
        <div ref={skillsRef}>
          <Row className="justify-content-center">
            {professionalSkills.map((skill, index) => (
              <Col key={index} md={6} lg={4} className="mb-4">
                <Card className="h-100" style={{ 
                  backgroundColor: 'rgba(255, 255, 255, 0.05)', 
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  color: 'white',
                  borderRadius: '15px',
                  overflow: 'hidden',
                  transition: 'transform 0.3s ease'
                }}>
                  <Card.Img
                    variant="top"
                    src={skill.image}
                    style={{
                      height: '180px',
                      objectFit: 'cover'
                    }}
                  />
                  <Card.Body className="d-flex flex-column">
                    <Card.Title style={{ color: '#8A2BE2', fontSize: '1.2em', marginBottom: '15px' }}>
                      {skill.title}
                    </Card.Title>
                    <Card.Text style={{ fontSize: '0.9em', marginBottom: '15px', flexGrow: 1 }}>
                      {skill.description}
                    </Card.Text>
                    <div>
                      {skill.skills.map((item, skillIndex) => (
                        <span 
                          key={skillIndex}
                          style={{
                            display: 'inline-block',
                            backgroundColor: 'rgba(138, 43, 226, 0.2)',
                            color: '#b892f8',
                            padding: '4px 10px',
                            margin: '3px',
                            borderRadius: '15px',
                            fontSize: '0.8em'
                          }}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
        
        <Row className="mt-5 pt-5">
          <Col className="text-center">
            <p className="text-light">Visualize and share your professional skills</p>
          </Col>
        </Row>
      </Container>
    </Container>
  );
};

export default ProfessionalSkills;