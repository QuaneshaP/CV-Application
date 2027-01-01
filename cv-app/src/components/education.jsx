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
                            Degree Type
                            <select style={{ width: '50%' }}
                                name="degree"
                                onChange={handleChange}
                                value={info.degree}>
                                <option value="Associate's">Associate's </option>
                                <option value="Bachelor's">Bachelor's</option>
                                <option value="Masters">Masters</option>
                                <option value="Doctorate">Doctorate</option>

                            </select>
                        </label>
                        <div className="dates">
                            <label className="form">
                                Date Started
                                <input
                                    type="date"
                                    name="dateStartEdu"
                                    value={info.dateStartEdu}
                                    onChange={handleChange}>
                                </input>
                            </label>
                            <label className="form">
                                Date Ended
                                <input
                                    type="date"
                                    name="dateEndEdu"
                                    value={info.dateEndEdu}
                                    onChange={handleChange}>
                                </input>
                            </label>

                        </div>




                    </div>
                    <button onClick={onSubmit}>
                        Submit
                    </button>

                </section>
            </form>
        </>
    )
}