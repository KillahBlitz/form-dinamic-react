import { Container } from "react-bootstrap";
import CardFruit from "./CardFruit";
import { useState } from "react";

export const fruits = [
    {
        id: 1,
        name: "Apple",
        emoji: "🍎",
        description: "A sweet red fruit that is often used in pies and salads."
    },
    {
        id: 2,
        name: "Banana",
        emoji: "🍌",
        description: "A long yellow fruit that is a great source of potassium."
    },
    {
        id: 3,
        name: "Orange",
        emoji: "🍊",
        description: "A juicy citrus fruit that is rich in vitamin C."
    },
    {
        id: 4,
        name: "Grape",
        emoji: "🍇",
        description: "A small round fruit that can be red, green, or purple."
    },
]

export default function FirstStep() {
    const [selectedFruit, setSelectedFruit] = useState(null);

    const clickFruit = (fruit) => {
        setSelectedFruit(fruit);
        localStorage.setItem("FruitName", fruit.name);
        localStorage.setItem("FruitEmoji", fruit.emoji);
    }

    return (
        <div className="first-step">
            <h2>Step 1: Choose your favorite fruit</h2>
            <h4>Select your favorite fruit and then click the button of "Next Step"</h4>
            <Container className="p-5 text-center">
                {fruits.map((fruit, index) => (<CardFruit key={index} fruit={fruit} clickFruit={clickFruit}/>))}
                {selectedFruit && (
                    <div className="selected-fruit">
                        <h3>You selected: {selectedFruit.name} {selectedFruit.emoji}</h3>
                        <p>{selectedFruit.description}</p>
                    </div>
                )}
            </Container>
        </div>
    );
}