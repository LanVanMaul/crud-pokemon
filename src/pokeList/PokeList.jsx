import { useState, useEffect } from "react";
import "./pokeList.css";

const PokeList = () => {
    const [list, setList] = useState([]);

    useEffect(() => {
        //Aqui voy a llamar a mi API para setear mi lista de pokemones
        setList([
            {
                name: "Pikachu",
            },
            {
                name: "Ditto",
            },
            {
                name: "Rayquaza",
            },
            {
                name: "Hitmonlee"
            },
            {
                name: "Alakazan"
            },
        ]);
    }, []);

    return(
        <div className="pokeListContainer">
            {list?.map((pokemon) => {
                return(
                    <div className="card">
                        <p>{pokemon.name}</p>
                    </div>
                )
            })}
        </div>
    );
};

export default PokeList;