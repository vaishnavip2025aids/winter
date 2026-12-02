
import React, { useContext } from "react";
import { StudentContext } from "../StudentContext";

const Greeting = () => {
    const studentName = useContext(StudentContext);

    return (
        <div>
            Greeting {studentName}
        </div>
    );
};

export default Greeting;
