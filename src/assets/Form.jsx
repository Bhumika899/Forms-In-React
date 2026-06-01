import { useState } from "react"
export default function form() {
    // let [fullName, setFullName] = useState("");
    // let [username, setUsername] = useState("");
    let [formData, setFormData] = useState({
        fullName: "",
        username: "",
        password: ""
    });

    // let handleNameChnage = (event) => {
    //     setFullName(event.target.value);
    // };
    // let handleUsername = (event) => {
    //     setUsername(event.target.value);
    let handleInputChange = (event) => {
        setFormData((currData) => {

            return { ...currData, [event.target.name]: event.target.value };
        });

    };

    let handleSubmit = (event) => {
        event.preventDefault();
        setFormData({
            fullName: "",
            username: "",

        })
    }
        ;
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <label htmlFor="fullName">Enter Full Name</label><input id="fullName" type="text" placeholder="enter your name" value={formData.fullName} onChange={handleInputChange} name="fullName" />
                <br>
                </br><br></br><br></br>
                <label htmlFor="username">Enter Username</label><input id="username" type="text" placeholder="enter username" value={formData.username} name="username" onChange={handleInputChange} />
                <br></br>
                <br></br>
                <label htmlFor="password">Enter password</label><input id="password" type="password" placeholder="enter password" value={formData.password} name="password" onChange={handleInputChange} /></form>
            <button>Submit</button></div>
    )
};