import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Particle from "../Particle";
import { AiOutlineDownload, AiOutlineMail, AiOutlinePhone, AiOutlineHome, AiOutlineGithub } from "react-icons/ai";
import { FaGraduationCap, FaCode, FaProjectDiagram, FaUsers, FaLanguage, FaStar } from "react-icons/fa";
import resumePdf from "../../Professional CV Resume.pdf";
import profileImage from "../../Assets/me.jpg";

function ResumeNew() {
  const resumeData = {
    name: "SHAMEENTHAN SIVANANTHAN",
    title: "IT Student & Developer",
    contact: {
      email: "Shameenthan01@gmail.com",
      phone: "+94704147092",
      address: "186/20 Point Pedro Road, Kurunathasamy Lane, Jaffna, Sri Lanka",
      github: "https://github.com/Shameenthan"
    },
    about: "I am a Year 2 Semester 1 student at the University of Bedfordshire (UoB) of SLIIT City Uni Jaffna, specializing in designing, developing, and implementing scalable web and mobile applications. Proficient in full-stack development and cloud technologies. Strong problem-solving skills and a passion for writing clean, efficient code.",
    education: {
      institution: "SLIIT City Uni Jaffna",
      degree: "B.Sc (Hons) in IT (Cyber Security)",
      graduation: "Expected Graduation: October 2026"
    },
    technicalSkills: [
      { name: "C++", level: 85 },
      { name: "Java", level: 80 },
      { name: "MySQL", level: 75 },
      { name: "HTML & CSS", level: 90 },
      { name: "JavaScript", level: 85 },
      { name: "PHP", level: 70 },
      { name: "Bootstrap", level: 75 },
      { name: "Firebase", level: 65 },
      { name: "Gradle", level: 60 }
    ],
    projects: [
      {
        name: "Mobile Shop Management System",
        description: "A comprehensive system for managing mobile shop inventory, sales, and customer data.",
        techStack: ["HTML & CSS", "JavaScript", "PHP", "MySQL"]
      },
      {
        name: "Student Management System",
        description: "Web application for managing student records, grades, and academic information.",
        techStack: ["HTML & CSS", "JavaScript", "Bootstrap"]
      },
      {
        name: "Movie Ticket Booking App",
        description: "Mobile application for browsing movies and booking tickets with secure payment processing.",
        techStack: ["Java", "Gradle (Groovy Scripting)", "Firebase"]
      }
    ],
    otherSkills: [
      "Communication Skills", "Project Management", "Teamwork & Collaboration",
      "Creativity & Innovation", "Time Management", "Problem Solving"
    ],
    languages: [
      { name: "Tamil", proficiency: "Native" },
      { name: "English", proficiency: "Professional" }
    ],
    references: [
      {
        name: "Mr. V.A.M.R. Sinthujan",
        position: "Lecturer",
        institution: "SLIIT Northern Uni Jaffna, Sri Lanka",
        email: "sinthujan@northernuni.com",
        phone: "+94768035092",
        qualifications: "B.Sc (Hons) in IT (Cyber Security)"
      },
      {
        name: "Mr. K. Thiruthanigesan",
        position: "Lecturer",
        institution: "Department of IT, SLIIT Northern Uni, Jaffna, Sri Lanka",
        email: "thiruthanigesan.k@sliit.lk",
        phone: "+94768035092",
        qualifications: "B.Sc, M.Sc Comp. Sci., M.Phil (Reading)"
      }
    ]
  };

  // Skill level visual indicator
  const renderSkillLevel = (level) => {
    return (
      <div style={{ 
        width: "100%", 
        backgroundColor: "rgba(255, 255, 255, 0.1)", 
        borderRadius: "10px", 
        height: "8px",
        marginTop: "5px"
      }}>
        <div style={{ 
          width: `${level}%`, 
          backgroundColor: "#c084f5", 
          borderRadius: "10px", 
          height: "100%",
          transition: "width 1s ease-in-out"
        }}></div>
      </div>
    );
  };

  return (
    <div style={{ backgroundColor: "#0f0f1a", minHeight: "100vh" }}>
      <Container fluid className="resume-section" style={{ paddingTop: "50px" }}>
        <Particle />
        
        {/* Download Button */}
        <Row style={{ justifyContent: "center", position: "relative", marginBottom: "40px" }}>
          <Button
            variant="primary"
            href={resumePdf}
            target="_blank"
            download="Shameenthan_Resume.pdf"
            style={{ 
              maxWidth: "250px", 
              backgroundColor: "#c084f5", 
              border: "none",
              borderRadius: "30px",
              padding: "10px 20px",
              fontWeight: "600",
              boxShadow: "0 4px 15px rgba(192, 132, 245, 0.3)"
            }}
          >
            <AiOutlineDownload />
            &nbsp;Download CV
          </Button>
        </Row>

        <Row style={{ justifyContent: "center", marginBottom: "50px" }}>
          <Col md={10} lg={9} xl={8}>
            <Card className="resume-card" style={{ 
              backgroundColor: "rgba(255, 255, 255, 0.03)", 
              border: "1px solid rgba(255, 255, 255, 0.1)", 
              color: "white",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.3)"
            }}>
              <Card.Body style={{ padding: "40px" }}>
                
                {/* Header with Profile */}
                <Row className="align-items-center mb-5">
                  <Col md={4} className="text-center mb-4 mb-md-0">
                    <div 
                      style={{
                        width: "180px",
                        height: "180px",
                        borderRadius: "50%",
                        overflow: "hidden",
                        margin: "0 auto",
                        border: "6px solid #c084f5",
                        boxShadow: "0 8px 20px rgba(192, 132, 245, 0.3)"
                      }}
                    >
                      <img 
                        src={profileImage} 
                        alt="Profile" 
                        style={{ 
                          width: "100%", 
                          height: "100%", 
                          objectFit: "cover" 
                        }} 
                      />
                    </div>
                  </Col>
                  <Col md={8}>
                    <div style={{ textAlign: "center" }}>
                      <h1 style={{ 
                        fontSize: "2.8em", 
                        color: "#c084f5", 
                        marginBottom: "10px",
                        fontWeight: "700"
                      }}>
                        {resumeData.name}
                      </h1>
                      <p style={{ 
                        fontSize: "1.3em", 
                        marginBottom: "20px",
                        color: "#a0a0c0"
                      }}>
                        {resumeData.title}
                      </p>
                      <Row>
                        <Col xs={12} sm={6}>
                          <p style={{ marginBottom: "8px" }}>
                            <AiOutlineMail style={{ color: "#c084f5", marginRight: "10px" }} />
                            {resumeData.contact.email}
                          </p>
                          <p style={{ marginBottom: "8px" }}>
                            <AiOutlinePhone style={{ color: "#c084f5", marginRight: "10px" }} />
                            {resumeData.contact.phone}
                          </p>
                        </Col>
                        <Col xs={12} sm={6}>
                          <p style={{ marginBottom: "8px" }}>
                            <AiOutlineHome style={{ color: "#c084f5", marginRight: "10px" }} />
                            {resumeData.contact.address}
                          </p>
                          <p style={{ marginBottom: "8px" }}>
                            <AiOutlineGithub style={{ color: "#c084f5", marginRight: "10px" }} />
                            <a href={resumeData.contact.github} target="_blank" rel="noopener noreferrer" style={{ color: "white" }}>
                              GitHub Profile
                            </a>
                          </p>
                        </Col>
                      </Row>
                    </div>
                  </Col>
                </Row>

                <Row>
                  {/* Left Column */}
                  <Col lg={6}>
                    {/* About Me */}
                    <section style={{ marginBottom: "30px" }}>
                      <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
                        <FaStar style={{ color: "#c084f5", fontSize: "1.5em", marginRight: "10px" }} />
                        <h2 style={{ color: "#c084f5", margin: "0", fontWeight: "600" }}>ABOUT ME</h2>
                      </div>
                      <p style={{ 
                        lineHeight: "1.6", 
                        color: "#d0d0e0",
                        paddingLeft: "35px"
                      }}>
                        {resumeData.about}
                      </p>
                    </section>

                    {/* Education */}
                    <section style={{ marginBottom: "30px" }}>
                      <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
                        <FaGraduationCap style={{ color: "#c084f5", fontSize: "1.5em", marginRight: "10px" }} />
                        <h2 style={{ color: "#c084f5", margin: "0", fontWeight: "600" }}>EDUCATION</h2>
                      </div>
                      <div style={{ paddingLeft: "35px" }}>
                        <h4 style={{ color: "white", marginBottom: "5px" }}>{resumeData.education.institution}</h4>
                        <p style={{ color: "#c084f5", marginBottom: "5px" }}>{resumeData.education.degree}</p>
                        <p style={{ color: "#a0a0c0" }}>{resumeData.education.graduation}</p>
                      </div>
                    </section>

                    {/* Technical Skills */}
                    <section style={{ marginBottom: "30px" }}>
                      <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
                        <FaCode style={{ color: "#c084f5", fontSize: "1.5em", marginRight: "10px" }} />
                        <h2 style={{ color: "#c084f5", margin: "0", fontWeight: "600" }}>TECHNICAL SKILLS</h2>
                      </div>
                      <div style={{ paddingLeft: "35px" }}>
                        {resumeData.technicalSkills.map((skill, index) => (
                          <div key={index} style={{ marginBottom: "15px" }}>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                              <span style={{ color: "white" }}>{skill.name}</span>
                              <span style={{ color: "#a0a0c0", fontSize: "0.9em" }}>{skill.level}%</span>
                            </div>
                            {renderSkillLevel(skill.level)}
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Languages */}
                    <section style={{ marginBottom: "30px" }}>
                      <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
                        <FaLanguage style={{ color: "#c084f5", fontSize: "1.5em", marginRight: "10px" }} />
                        <h2 style={{ color: "#c084f5", margin: "0", fontWeight: "600" }}>LANGUAGES</h2>
                      </div>
                      <div style={{ paddingLeft: "35px" }}>
                        {resumeData.languages.map((language, index) => (
                          <div key={index} style={{ 
                            display: "flex", 
                            justifyContent: "space-between", 
                            marginBottom: "10px",
                            alignItems: "center"
                          }}>
                            <span style={{ color: "white" }}>{language.name}</span>
                            <span style={{ 
                              color: "#c084f5", 
                              fontSize: "0.9em",
                              backgroundColor: "rgba(192, 132, 245, 0.1)",
                              padding: "3px 10px",
                              borderRadius: "10px"
                            }}>
                              {language.proficiency}
                            </span>
                          </div>
                        ))}
                      </div>
                    </section>
                  </Col>

                  {/* Right Column */}
                  <Col lg={6}>
                    {/* Projects */}
                    <section style={{ marginBottom: "30px" }}>
                      <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
                        <FaProjectDiagram style={{ color: "#c084f5", fontSize: "1.5em", marginRight: "10px" }} />
                        <h2 style={{ color: "#c084f5", margin: "0", fontWeight: "600" }}>PROJECTS</h2>
                      </div>
                      <div style={{ paddingLeft: "35px" }}>
                        {resumeData.projects.map((project, index) => (
                          <div key={index} style={{ 
                            marginBottom: "25px", 
                            padding: "20px",
                            backgroundColor: "rgba(255, 255, 255, 0.03)",
                            borderRadius: "10px",
                            borderLeft: "3px solid #c084f5"
                          }}>
                            <h4 style={{ color: "#c084f5", marginBottom: "10px" }}>{project.name}</h4>
                            <p style={{ color: "#d0d0e0", marginBottom: "15px", fontSize: "0.95em" }}>
                              {project.description}
                            </p>
                            <div>
                              <strong style={{ color: "white", display: "block", marginBottom: "8px" }}>Tech Stack:</strong>
                              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                                {project.techStack.map((tech, techIndex) => (
                                  <span key={techIndex} style={{ 
                                    backgroundColor: "rgba(192, 132, 245, 0.15)", 
                                    color: "#c084f5", 
                                    padding: "5px 12px", 
                                    borderRadius: "15px", 
                                    fontSize: "0.85em",
                                    fontWeight: "500"
                                  }}>
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Other Skills */}
                    <section style={{ marginBottom: "30px" }}>
                      <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
                        <FaUsers style={{ color: "#c084f5", fontSize: "1.5em", marginRight: "10px" }} />
                        <h2 style={{ color: "#c084f5", margin: "0", fontWeight: "600" }}>SOFT SKILLS</h2>
                      </div>
                      <div style={{ paddingLeft: "35px" }}>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                          {resumeData.otherSkills.map((skill, index) => (
                            <span key={index} style={{ 
                              backgroundColor: "rgba(192, 132, 245, 0.15)", 
                              color: "#c084f5", 
                              padding: "8px 15px", 
                              borderRadius: "20px", 
                              fontSize: "0.9em",
                              fontWeight: "500"
                            }}>
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </section>

                    {/* References */}
                    <section style={{ marginBottom: "30px" }}>
                      <div style={{ display: "flex", alignItems: "center", marginBottom: "15px" }}>
                        <FaUsers style={{ color: "#c084f5", fontSize: "1.5em", marginRight: "10px" }} />
                        <h2 style={{ color: "#c084f5", margin: "0", fontWeight: "600" }}>REFERENCES</h2>
                      </div>
                      <div style={{ paddingLeft: "35px" }}>
                        {resumeData.references.map((ref, index) => (
                          <div key={index} style={{ 
                            marginBottom: "20px", 
                            padding: "15px",
                            backgroundColor: "rgba(255, 255, 255, 0.03)",
                            borderRadius: "10px"
                          }}>
                            <p style={{ color: "#c084f5", fontWeight: "600", marginBottom: "5px" }}>{ref.name}</p>
                            <p style={{ color: "white", marginBottom: "5px" }}>{ref.position}</p>
                            <p style={{ color: "#a0a0c0", marginBottom: "5px", fontSize: "0.9em" }}>{ref.institution}</p>
                            <p style={{ color: "#a0a0c0", marginBottom: "5px", fontSize: "0.9em" }}>
                              <AiOutlineMail style={{ marginRight: "5px" }} /> {ref.email}
                            </p>
                            <p style={{ color: "#a0a0c0", marginBottom: "5px", fontSize: "0.9em" }}>
                              <AiOutlinePhone style={{ marginRight: "5px" }} /> {ref.phone}
                            </p>
                            {ref.qualifications && (
                              <p style={{ color: "#a0a0c0", fontSize: "0.85em" }}>
                                <strong>Qualifications:</strong> {ref.qualifications}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </section>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Bottom Download Button */}
        <Row style={{ justifyContent: "center", position: "relative", marginTop: "20px", marginBottom: "50px" }}>
          <Button
            variant="primary"
            href={resumePdf}
            target="_blank"
            download="Shameenthan_Resume.pdf"
            style={{ 
              maxWidth: "250px", 
              backgroundColor: "#c084f5", 
              border: "none",
              borderRadius: "30px",
              padding: "10px 20px",
              fontWeight: "600",
              boxShadow: "0 4px 15px rgba(192, 132, 245, 0.3)"
            }}
          >
            <AiOutlineDownload />
            &nbsp;Download CV
          </Button>
        </Row>
      </Container>
    </div>
  );
}

export default ResumeNew;