import { Component } from "react";

class Modal extends Component {
    componentDidMount() {
        window.addEventListener("keydown", this.handleKeyDown);
    }

    componentWillUnmount() {
        window.removeEventListener("keydown", this.handleKeyDown);
    }

    handleKeyDown = (event) => {
        if (event.key === "Escape") {
            this.props.onClose();
        }
    };

    handleOverlayClick = (event) => {
        if (event.target === event.currentTarget) {
            this.props.onClose();
        }
    };

    render() {
        return (
            <div className="overlay" onClick={this.handleOverlayClick}>
                <div className="modal">
                    <img src={this.props.src} alt="" />
                </div>
            </div>
        );
    }
}

export default Modal;
