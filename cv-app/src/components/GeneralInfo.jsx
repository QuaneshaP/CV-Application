import { useState } from "react";
import '../styles.css'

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
                                name={info.lastName}
                                value={info.lastName}
                                placeholder="Last Name"
                                onChange={handleChange}>
                            </input>
                        </label>
                        <label className="form">
                            Email
                            <input
                                type="email"
                                name={info.email}
                                value={info.email}
                                placeholder="Email">
                            </input>
                        </label>
                        <label className="form">
                            Phone Number
                            <input
                                type="number"
                                name={info.phone}
                                value={info.phone}
                                placeholder="Phone Number">
                            </input>
                        </label>
                    </div>
                    <button onClick={onSubmit}>
                        Submit
                    </button>
                    <button>
                        Edit
                    </button>
                </section>
            </form>

        </div>
    )
}