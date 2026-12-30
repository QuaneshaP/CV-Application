
export function SuccessPage({ info, onSubmit }) {
    return (
        <div className="success">
            <div className="section1">
                <h1>Hello, {info.firstName} {info.lastName}</h1>
            </div>
            <button type="submit"
                onClick={onSubmit}>
                Edit
            </button>
        </div>

    )
}
