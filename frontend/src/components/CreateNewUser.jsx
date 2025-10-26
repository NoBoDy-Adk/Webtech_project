import React,{useState} from "react";
import { createNewUser } from "../api/bankAPI";

import "./styles/createNewUser.style.css";

const CreateNewUser =({creationConfirmed,setCreationConfirmed})=>{
    [firstName,setFirstName]=useState("");
    [lastName,setLastName]=useState("");
    [email,setEmail]=useState("");
    
    handleConfirmCreateNewUser=()=>{
        createNewUser({
            firstName: firstName,
            lastName: lastName,
            email: email,
        })
        .then((response) => {
            setFirstName("");
            setLastName("");
            setEmail("");
            setCreationConfirmed(true);
            console.log("confirm created user res:", response);
            setUsers([...users, response.data]);
        })
        .catch((error) => {
            console.log("error creating user", error);
        });

    };
    handleCancelCreateNewUser=()=>{
        console.log(" set to false");
        setFirstName("");
        setLastName("");
        setEmail("");
    };
    return (
        <div className="create-new-user-container">
            {!creationConfirmed && (
                <>
                    <div className="form-container">
                        <input
                            type="text"
                            placeholder="First name"
                            value={firstName}
                            onChange={(event) =>
                                setFirstName(event.target.value)
                            }
                        />
                        <input
                            type="text"
                            placeholder="Last name"
                            value={lastName}
                            onChange={(event) =>
                                setLastName(event.target.value)
                            }
                        />
                        <input
                            type="text"
                            placeholder="Email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                        />
                        <button onClick={handleConfirmCreateNewUser}>
                            Create
                        </button>
                        <button onClick={handleCancelCreateNewUser}>
                            Cancel
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default CreateNewUser;
