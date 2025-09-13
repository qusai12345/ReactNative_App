import React from 'react';

function Click(){
    alert("Hello User the Pages Web .");
}

const Buttons = () => (
    <div style={{textAlign : "center"}}>
        <button onClick={Click} style={{width:"100px" , height:"50px" , color:'white' ,backgroundColor:"blue"}}>
            Click
        </button>
    </div>
);


export default Buttons;
