import { Col, Container, Row } from "react-bootstrap";
import "./Services.css";
import imglinkedin from "../../assets/img/LinkedinImage.jpg";
import imggithub from "../../assets/img/GithubImage.jpg";
import imginstagram from "../../assets/img/instagramImage.jpg";
import CardService from "./CardService";

export default function Services() {
    const servicesarray = [
        {

        title: "My LinkedIn",
        subtitle: "something about me and my professional life",
        image: imglinkedin,
        footer: "Go to LinkedIn",
        link: "https://www.linkedin.com/in/monroy-jacobo",
        },
        {

        title: "My GitHub",
        subtitle: "something about my work and my projects",
        image: imggithub,
        footer: "Go to GitHub",
        link: "https://github.com/KillahBlitz",
        },        
        {

        title: "My Instagram",
        subtitle: "something about me and my personal life",
        image: imginstagram,
        footer: "Go to Instagram",
        link: "https://www.instagram.com/beetle_cod3/",
        }
    ];

    return(
        <div className="services p-4 mt-5">
            <Container fluid>
                <Row className="justify-content-center">
                    <Col xs={12} md={8}>
                        <h2 className="text-center">Services</h2>
                        <h4 className="pb-3 text-center">Check some about me and how to contact me</h4>
                        <Row xs={12} md={3} className="g-4 mt-4">
                            {servicesarray.map((service, index) => (
                                <CardService service={service} key={index}/>
                            ))}
                        </Row>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}