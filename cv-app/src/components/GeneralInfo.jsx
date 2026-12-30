import { useState } from "react";
import '../styles.css'
//Component for general infomation
export function Generalinfo({ info, setInfo, onSubmit }) {


    const handleChange = (e) => {
        setInfo({
            ...info,
            [e.target.name]: e.target.value
        });
    };


    return (
        <div>
            <h1 className="header">CV Application</h1>
            <form onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
            }}>
                <section className="first-section">
                    <h2>General Info</h2>

                    <div className="Name">
                        <label className="form">
                            First Name
                            <input
                                type="text"
                                name="firstName"
                                value={info.firstName}
                                placeholder="First Name"
                                onChange={handleChange}

                            >
                            </input>
                        </label>
                        <label className="form">
                            Last Name
                            <input
                                type="text"
                                name="lastName"
                                value={info.lastName}
                                placeholder="Last Name"
                                onChange={handleChange}>
                            </input>
                        </label>
                        <label className="form">
                            Email
                            <input
                                type="email"
                                name="email"
                                value={info.email}
                                placeholder="Email"
                                onChange={handleChange}>

                            </input>
                        </label>
                        <label className="form">
                            Phone Number
                            <input
                                type="number"
                                name="phone"
                                value={info.phone}
                                placeholder="Phone Number"
                                onChange={handleChange}>
                            </input>
                        </label>
                    </div>
                    <button onClick={onSubmit}>
                        Submit
                    </button>
                </section>
            </form>

        </div>
    )
}