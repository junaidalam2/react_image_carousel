import '../css/ButtonPanel.css'

function LeftButton({ onClick }) {

    return (
        <div>
            <button className="ButtonNav" onClick={onClick}>
                ⬅
            </button>
        </div>
    )

}

export default LeftButton;
