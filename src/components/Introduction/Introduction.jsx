import { Button, Col, Container, Row } from "react-bootstrap";
import "./Introduction.css";

export default function Introduction(){
    return(
        <div className="introduction p-3 p-lg-5 mt-5">
            <Container fluid>
                <Row className="justify-content-md-center">
                    <Col xs={12} md={8}>
                        <h1 className="pl-2 text-center">
                            Welcome to dynamic Form{" "}
                            <span className="pt-2 pb-4">
                                New Style Desing
                            </span>
                        </h1>
                        <h4 className="text-center pt-3">
                            Hi, my name is <span className="text-primary">Jacobo Monroy</span> and I ask be a Full Stack Developer. This is a project in ReactJS. I have used React Bootstrap for the UI components and React Hook Form for form handling.
                        </h4>
                        <div className="d-flex container-actions mt-5">
                            <div className="container-button">
                                <Button className="p-3" onClick={() => window.open("https://www.youtube.com/@beetlecode3", "_blank")}>Touch Me</Button>
                                <Button className="p-3">Touch Me</Button>
                            </div>
                            <div className="btn-start-create">
                                <a href="#dynamic-form">Start to Create ➡️</a>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}