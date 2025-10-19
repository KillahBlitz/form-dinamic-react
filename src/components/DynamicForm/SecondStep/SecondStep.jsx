import { useState } from "react";
import { Col, Container, Form, Row } from "react-bootstrap";
import Select from "react-select";

const options = [
    { id: 1, value: 'football', label: '⚽ Football' },
    { id: 2, value: 'computer', label: '💻 Computer' },
    { id: 3, value: 'play', label: '🎮 Play' },
    { id: 4, value: 'music', label: '🎵 Music' },
    { id: 5, value: 'photo', label: '📷 Photo' },
    { id: 6, value: 'swim', label: '🏊 Swim' },
    { id: 7, value: 'run', label: '🏃 Run' }
];

export default function SecondStep() {
    const [selectOption, setSelectOption] = useState(null);

    const hobbiesSer = JSON.stringify(selectOption);
    localStorage.setItem('hobbies', hobbiesSer);

    const onChangeAdditionalHobbie = (e) => {
        const sport = e.target.value;
        localStorage.setItem('additionalHobbie', sport);
    }

    return (
        <div className="second-step">
            <h2>Step 2: Select your favorite sport</h2>
            <h4>Tell me about your hobbies</h4>
            <Container className="p-5 text-center">
                <Row className="justify-content-md-center">
                    <Col lg="7">
                        <h5>Select your Hobbies</h5>
                        <Select defaultValue={selectOption} onChange={setSelectOption} options={options} isSearchable isMulti></Select>
                    </Col>
                    <Col lg="7" className="mt-4">
                        <h5>Do you want to add more?</h5>
                        <Form.Control type="text" placeholder="Add more hobbies" onChange={(e) => onChangeAdditionalHobbie(e)}/>
                    </Col>
                </Row>
            </Container>
        </div>
    );
}