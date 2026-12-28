import { useState } from "react";

export function Education({ info, setInfo, onSubmit }) {

    const handleChange = (e) => {
        setInfo({
            ...info,
            [e.target.name]: e.target.value
        });
    };

    return (
        <>
            <form onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
            }}>
                <section className="first-section">
                    <h2>Educational Experience</h2>

                    <div className="Name">
                        <label className="form">
                            School/University
                            <input
                                type="text"
                                name="school"
                                value={info.school}
                                placeholder="University"
                                onChange={handleChange}

                            >
                            </input>
                        </label>
                        <label className="form">
                            Major
                            <input
                                type="text"
                                name="major"
                                value={info.major}
                                placeholder="Major/Minor"
                                onChange={handleChange}>
                            </input>
                        </label>
                        <label className="form">
                            Date
                            <input
                                type="date"
                                name="date"
                                value={info.date}
                                placeholder="Date of Attendance">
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
        </>
    )
}