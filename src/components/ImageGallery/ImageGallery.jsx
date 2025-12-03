import { Component } from "react";
import ImageGalleryItem from "../ImageGalleryItem/ImageGalleryItem";

class ImageGallery extends Component {
    render() {
        const { images, onImageClick } = this.props;
        return (
            <ul className="gallery">
                {images.map((img) => (
                    <ImageGalleryItem
                        key={img.id}
                        webformatURL={img.webformatURL}
                        largeImageURL={img.largeImageURL}
                        onClick={onImageClick}
                    />
                ))}
            </ul>
        );
    }
}

export default ImageGallery;
