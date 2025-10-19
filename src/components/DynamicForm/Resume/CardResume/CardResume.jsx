import { Card } from "react-bootstrap";
import './CardResume.css';

export default function CardResume(props) {
    const {title, subtitle, text} = props;

    return(
        <Card className="text-center p-2 card-resume">
            <Card.Body>
                <Card.Title>{title && title}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">{subtitle}</Card.Subtitle>
                <Card.Text><b>{text}</b></Card.Text>
            </Card.Body>
        </Card>
    );
}