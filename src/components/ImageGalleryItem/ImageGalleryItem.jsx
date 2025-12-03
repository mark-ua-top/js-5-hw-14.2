import { Component } from "react";

class ImageGalleryItem extends Component {
    handleClick = () => {
        this.props.onClick(this.props.largeImageURL);
    };

    render() {
        const { webformatURL } = this.props;
        return (
            <li className="gallery-item" onClick={this.handleClick}>
                <img src={webformatURL} alt="" />
            </li>
        );
    }
}

export default ImageGalleryItem;
