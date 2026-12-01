import { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css'


export interface FormDataTypes{
    name: string;
    race: string;
    class: string;
    level: number;
    description: string;
    public: boolean;
}

interface FormProps{
    onSubmit: (data: FormDataTypes) => void;
}

function Form({onSubmit}: FormProps) {
    const [x, setX] = useState<boolean>(true);

    const [formData, setFormData] = useState<FormDataTypes>({
        name: "",
        race: "",
        class: "",
        level: 0,
        description: "",
        public: true
    });

    const [errors, setErrors] = useState({});

    console.log(formData);
   
    function handleChange(event){
        event.preventDefault();
        const name = event.target.name;
        const value = event.target.value;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    function validateFormData(data: FormDataTypes){
        const errors: Partial<Record<keyof FormDataTypes, string>> = {};

        if(data.name.trim().length < 3){
            errors.name = "Imię musi mieć co najmniej 3 znaki";
        }

        if(data.name.trim().length > 20){
            errors.name = "Imię nie może mieć więcej niż 20 znaków";
        }

        if(!data.race){
            errors.race = "Rasa jest wymagana";
        }

        if(!data.class){
            errors.class = "Klasa jest wymagana";
        }

        if(data.level < 1 || data.level > 100){
            errors.level = "Poziom musi być liczbą od 1 do 100";
        }

        if(data.description.trim().length > 200){
            errors.description = "Opis postaci może mieć maksymalnie 200 znaków";
        }

        return errors;
    }


    return (
        <>
            <form onSubmit={(e) => {
                e.preventDefault();
                const errors = validateFormData(formData);
                setErrors(errors);
                if (Object.keys(errors).length === 0) {
                    onSubmit(formData);
                }
            }} className="form d-flex flex-column ">

                <label htmlFor="nameField" className="">Imię postaci: </label>
                <input type="text" id="nameField" name="name" onChange={handleChange} />
                {errors.name && <p className="text-danger">{errors.name}</p>}

                <label htmlFor="raceSelect" className="">wybierz Rasę:</label>
                <select id="raceSelect" name="race" onChange={handleChange}>
                    <option value="Człowiek">Człowiek</option>
                    <option value="Elf">Elf</option>
                    <option value="Krasnolud">Krasnolud</option>
                    <option value="Ork">Ork</option>
                </select>
                {errors.race && <p className="text-danger">{errors.race}</p>}

                <label htmlFor="classSelect" className="">wybierz Klasę:</label>
                <select id="classSelect" name="class" onChange={handleChange}>
                    <option value="Wojownik">Wojownik</option>
                    <option value="Mag">Mag</option>
                    <option value="Łucznik">Łucznik</option>
                </select>
                {errors.class && <p className="text-danger">{errors.class}</p>}

                <label htmlFor="levelField" className="">Poziom: </label>
                <input type="number" id="levelField" name="level" onChange={handleChange}/>
                {errors.level && <p className="text-danger">{errors.level}</p>}

                <label htmlFor="descriptionField" className="">Opis Postaci: </label>
                <textarea id="descriptionField" name="description" onChange={handleChange}/>
                {errors.description && <p className="text-danger">{errors.description}</p>}

                <label htmlFor="isPublicCheck">Czy Postać jest Publiczna:</label>
                <input type="checkbox" name="public" checked={x} onChange={() => {
                    setX(!x);
                    setFormData(prev => ({
            ...prev,
            public: !x
        }))
                }
            }></input>

                <input type="submit"/>

            </form>
        </>
    );
}

export default Form;