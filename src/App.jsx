import { BrowserRouter, NavLink, Route, Routes, useParams } from "react-router-dom";
import "./App.css";
import UseMemoExample from "./components/UseMemoExample.jsx";
import { Container, Nav, Navbar, NavDropdown } from "react-bootstrap";
function Home() {
    return <main>Home</main>;
}

function Customer() {
    const { name } = useParams();

    return <main>Hello: {name}</main>;
}

function App() {
    return (
        <BrowserRouter>
            <Navbar expand="lg" className="bg-body-tertiary">
                <Container>
                    <Navbar.Brand href="/">reactexample</Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                        <Nav className="me-auto">
                            <NavDropdown title="Dropdown" id="basic-nav-dropdown">
                                <NavDropdown.Item href="/use-memo">usememo</NavDropdown.Item>
                                <NavDropdown.Item href="/customer/John">useparams</NavDropdown.Item>
                            </NavDropdown>
                        </Nav>
                    </Navbar.Collapse>
                </Container>
            </Navbar>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/use-memo" element={<UseMemoExample />} />
                <Route path="/customer/:name" element={<Customer />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
