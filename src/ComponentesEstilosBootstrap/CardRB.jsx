import { Container, Button, Card } from "react-bootstrap"
import image from "../assets/3.jpg"

function CardRB() {
    return (
    <Container >
        <Card style={{ width: "300px" }}>
        <Card.Img variant="top" src={image} />
        <Card.Body>
            <Card.Title>Ejemplo</Card.Title>
            <Card.Text>Ejemplo Card Bootstrap </Card.Text>
            <Button variant="dark">Aceptar</Button>
        </Card.Body>

        </Card>
    </Container>
    )
}

export default CardRB
