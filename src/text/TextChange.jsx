import { useState} from "react";

const TextChange = () => {
    
    const [show, setShow] = useState (true);

        const handleShow = () => {
            setShow(!show);
            console.log(setShow);
    }




    return(
        <>
        <button onClick={ handleShow }>Hide / Show</button>
        {show === true && <h2>VISIBLE</h2>}
        </>
    );
}

export default TextChange;