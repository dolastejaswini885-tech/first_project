
import React, { useState } from "react";

const Toogle = () => {
    const [isOn, setIsOn] = useState(false);

    const Gaurav = () => {
        setIsOn(!isOn); // 1. Fixed: Changed | to !
    };

    return (
        <>
            <div>Toogle</div>
            <button 
                onClick={Gaurav}
                style={{
                    backgroundColor: isOn ? "green" : "red", // 2. Fixed: Changed ison to isOn
                    color: "white",
                    padding: "10px",
                    border: "none",
                    borderRadius: "5px"
                }}
            > {/* 3. Fixed: Added missing closing bracket here */}
                {isOn ? "ON" : "OFF"}
            </button>
        </>
    );
};

export default Toogle;


        