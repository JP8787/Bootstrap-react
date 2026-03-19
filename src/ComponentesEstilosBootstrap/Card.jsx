import image from "../assets/image.png"
function Card() {
    return (
    <div className='container'>  
    <div className='card' style={{width: "300px"}}>
        <img src={image} className="card-img-top" />
        <div className='card-body'>
            <h5 className='card-title'>Ejemplo</h5>
            <p className='card-text'>Este es un ejemplo de texto dentro de la tarjeta.</p>
            <button className='btn btn-dark'>Boton</button>

        </div>
    </div>
    </div>
    )
}

export default Card  
