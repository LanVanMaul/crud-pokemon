import React from "react";
import { useState, useEffect } from "react";
import './Menu.css';
import pokemonLogo from '../assets/pokemonLogo.png';
import pokeBall from '../assets/pokeball.png';


const Menu = () =>{
    // mi bloque de use state para declarar la variable de estado menuOptions y la función setMenuOptions para actualizarla. Inicialmente, menuOptions se establece en null.
    const [menuOptions, setMenuOptions] = useState(null);
    
    // useEffect funcion que se lee al primer renderizado del componente
    useEffect(()=>{
        
    },[]);

    
    return (
        <div className="menu">
            <div className="leftContainer">
                <img src={pokemonLogo} alt="pokemon logo" className="pokemonLogo"/>
            </div>
            <div className="centerContainer">
                <h1>Pokemon Deck</h1>
            </div>
            <div className="rightContainer">
                <img src={pokeBall} alt="pokeball" className="pokeBall"/>
            </div>
        </div>
    )
};

export default Menu;