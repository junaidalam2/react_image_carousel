import '../css/ButtonPanel.css'

function RightButton({ onClick }) {

    return (
        <div>
            <button className="ButtonNav" onClick={onClick}>
                ➡
            </button>
        </div>
    )

}

export default RightButton;
