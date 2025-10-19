import {Container, Navbar } from "react-bootstrap";

export default function NavbarMenu() {
  return (
    <div>
        <Navbar bg="dark" variant="dark">
            <Container>
                <Navbar.Brand href="#!">Dynamic <b>WebSite</b></Navbar.Brand>
                <Navbar.Toggle/>
                <Navbar.Collapse className="justify-content-end">
                    <Navbar.Text>
                        Signed in as: {" "} <a href="https://github.com/KillahBlitz" target="_blank" rel="noreferrer">Jacobo Monroy</a>
                    </Navbar.Text>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    </div>
  );
}