import { useState } from "react";

export function Experience({ info, setInfo, onSubmit }) {

    const handleChange = (e) => {
        setInfo({
            ...info,
            [e.target.name]: e.target.value
        });
    };
    const handleDate = (e) => {
        const { name, value } = e.target;

        setInfo((prevInfo) => ({
            ...prevInfo,
            [name === "date-start" ? "dateStart" : dateEnd]: value
        }))
    }

    return (
        <div>
            <form onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
            }}>
                <section className="first-section">
                    <h2>Job Experience</h2>

                    <div className="Name">
                        <label className="form">
                            Company Name
                            <input
                                type="text"
                                name="company"
                                value={info.company}
                                placeholder="Company Name"
                                onChange={handleChange}
                            >
                            </input>
                        </label>
                        <label className="form">
                            Position
                            <input
                                type="text"
                                name="position"
                                value={info.position}
                                placeholder="Position/Job Title"
                                onChange={handleChange}>
                            </input>
                        </label>
                        <label className="form">
                            Responsibilites
                            <textarea
                                rows={5}
                                name="duties"
                                value={info.duties}
                                placeholder="Duties"
                                onChange={handleChange}>
                            </textarea>
                        </label>
                        <div id="dates">
                            <label className="form">
                                Date Started
                                <input
                                    type="date"
                                    name="date-start"
                                    value={info.dateStart}
                                    onChange={handleDate}>
                                </input>
                            </label>
                            <label className="form">
                                Date Ended
                                <input
                                    type="date"
                                    name="date-end"
                                    value={info.dateEnd}
                                    onChange={handleDate}>
                                </input>
                            </label>
                        </div>
                    </div>
                    <button onClick={onSubmit}>
                        Submit
                    </button>
                </section>
            </form>

        </div >
    )

}