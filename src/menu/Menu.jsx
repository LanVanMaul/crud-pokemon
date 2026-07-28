import React from "react";
import { useState, useEffect } from "react";
import './Menu.css';

const Menu = () =>{
    // mi bloque de use state para declarar la variable de estado menuOptions y la función setMenuOptions para actualizarla. Inicialmente, menuOptions se establece en null.
    const [menuOptions, setMenuOptions] = useState(null);
    
    // useEffect funcion que se lee al primer renderizado del componente
    useEffect(()=>{
        setMenuOptions([
            {id:1, name:"Home"},
            {id:2, name:"About"},
            {id:3, name:"Contact"}
        ]);
    },[]);

    // return es la función que devuelve el contenido del componente Menu. Renderiza un encabezado "Menu" 
    return (
        <div>
            <h1>Menu</h1>
            <ul>
                {menuOptions?.map(item => (
                    <li 
                    className="item"
                    key={item.id}
                    >
                        {item.name}
                    </li>
                ))}
            </ul>
        </div>
    )
};

export default Menu;