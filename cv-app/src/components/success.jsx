
export function SuccessPage({ info }) {
    return (
        <div className="success">
            <div className="section1">
                <h1>Hello, {info.firstName} {info.lastName}</h1>
            </div>
            <button >
                Edit
            </button>
        </div>

    )
}
