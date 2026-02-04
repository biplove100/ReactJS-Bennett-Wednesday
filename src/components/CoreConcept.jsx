

export default function CoreConcept({title, description, image}){
    return(
        <li>
            <img src={image} alt="Components" />
            <h3>{title}</h3>
            <p>{description}</p>
        </li>
    )
}