function ImageCarousel({ position, onUpdatePosition }) {
    const images_arr = [
        "🍕",
        "🎬",
        "⭐",
        "🌙",
        "🚀"
    ]

    if (position < 0) {
        position = images_arr.length - 1;
        onUpdatePosition(position);
    };

    if (position >= images_arr.length) {
        position = 0;
        onUpdatePosition(position);
    };


    return (
        <div className="images">
            <p>{images_arr[position]}</p>
        </div>
    )

}

export default ImageCarousel