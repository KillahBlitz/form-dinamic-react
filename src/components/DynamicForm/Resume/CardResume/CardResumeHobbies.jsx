import { Card } from "react-bootstrap";
import './CardResume.css';

export default function Resume(props) {
    const {hobbiesStorage, subtitle, text} = props;

    return(
        <div>
            <Card className="text-center p-2 card-resume">
                <Card.Body>
                    <Card.Title>Hobbies</Card.Title>
                    <Card.Subtitle className="mb-2 text-muted">{subtitle}</Card.Subtitle>
                    <ul>
                        {hobbiesStorage.map((hobbie, index) => (
                            <li key={index}>{hobbie.label}</li>
                        ))}
                    </ul>
                </Card.Body>
            </Card>
            {text && (
                <Card className="text-center p-2 card-resume">
                    <Card.Body>
                        <Card.Subtitle><b>your aditional hobbie is:</b></Card.Subtitle>
                        <Card.Text>{text}</Card.Text>
                    </Card.Body>
                </Card>
            )}
        </div>
    );
}