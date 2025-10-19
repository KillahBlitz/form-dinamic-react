import { Button, CardGroup, Modal } from "react-bootstrap";
import CardResume from "./CardResume";
import CardResumeHobbies from "./CardResume/CardResumeHobbies";

export default function Resume({showModal, setStep, setModal}) {

    const favoriteFruit = localStorage.getItem('FruitName');
    const favoriteEmoji = localStorage.getItem('FruitEmoji');
    const hobbiesStorage = JSON.parse(localStorage.getItem('hobbies'));
    const additionalHobbie = localStorage.getItem('additionalHobbie');
    const comment = localStorage.getItem('comment');

    const clearform = () => {
        localStorage.clear();
        setModal(false);
        setStep(1);
    }

    return(
    <div>
        <Modal show={showModal} size='lg' arai-labelledby="contained-modal-title-vcenter" onHide={clearform} centered>
            <Modal.Header closeButton>
                <Modal.Title>✨✨Congratulations!✨✨</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <h4>Here you are your resume</h4>
                <CardGroup className="mt-4">
                    {favoriteEmoji && favoriteFruit && (<CardResume title={favoriteEmoji} subtitle="Your favorite fruit is" text={favoriteFruit}/>)}
                    {hobbiesStorage && (<CardResumeHobbies subtitle="Your hobbies are" text={additionalHobbie} hobbiesStorage={hobbiesStorage}/>)}
                    {comment && (<CardResume title="💬" subtitle="Your comment is" text={comment}/>)}
                </CardGroup>
            </Modal.Body>
            <Modal.Footer><Button onClick={clearform} variant="outline-dark">Exit and clear form</Button></Modal.Footer>
        </Modal>
    </div>
    );
}