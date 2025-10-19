export default function CardFruit(props) {

    const {fruit, clickFruit} = props;
    
    return (
        <button className="btn btn-primary m-2" id={fruit.id} onClick={() => clickFruit(fruit)}>
            {fruit.emoji} {fruit.name}
        </button>
    );
}