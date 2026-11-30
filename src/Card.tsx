import type {FormDataTypes} from "./form"

interface CardProps{
    character: FormDataTypes
}

function Card({character}: CardProps){
    return(
        <>
        {character && (
        <div className="card mt-4 p-3">
            <h2>{character.name}</h2>

            <p>Rasa: {character.race}</p>
            <p>Klasa: {character.class}</p>
            <p>Poziom: {character.level}</p>
            <p>Opis: {character.description}</p>
            <p>{character.public ? "Publiczna" : "Prywatna"}</p>
        </div>
    )}
        </>
    )
}
export default Card;