

export default function Button({ label, onPress }) {
    return(
        <button className="calc-button" onClick={onPress}>
            {label}
        </button>
    );
}