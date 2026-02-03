import { Container, Button } from 'react-bootstrap';

export default function Home() {
  return (
    <Container className="p-4 text-center">
      <h1 className="display-4 text-primary fw-bold">Groove</h1>
      <p className="lead">La escena de la música física, cerca de ti.</p>
      <Button variant="dark" size="lg">Explorar Tiendas</Button>
    </Container>
  );
}
