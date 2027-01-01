
export function SuccessPage({ info, onSubmit }) {
    return (
        <div className="success">
            <div className="section1">
                <h1>Hello, {info.firstName} {info.lastName}</h1>
                <hr />
                <p>{info.phone} * {info.email}</p>
                <hr />

            </div>
            <div className="section2">
                <h2>Education</h2>
                <div className="education-header">
                    <p>{info.degree}</p>
                    <p>{info.dateStartEdu} - {info.dateEndEdu}</p>
                </div>
                <div className="education-header">
                    <p>{info.school}</p>
                    <p>{info.major}</p>
                </div>
            </div>
            <button
                style={{ width: '10%' }}
                type="submit"
                onClick={onSubmit}>
                Edit
            </button>
        </div>

    )
}
