"use client";

import { Navbar, Container, Nav } from 'react-bootstrap';
import Link from 'next/link';

export default function Navigation() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
      <Container>
        <Navbar.Brand as={Link} href="/">Groove</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} href="/">Inicio</Nav.Link>
            <Nav.Link as={Link} href="/tiendas">Tiendas</Nav.Link>
          </Nav>
          <Nav>
             <Nav.Link as={Link} href="/login">Login</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}