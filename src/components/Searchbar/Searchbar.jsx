import { Component } from "react";

class Searchbar extends Component {
    state = { input: "" };

    handleChange = (event) => {
        this.setState({ input: event.target.value });
    };

    handleSubmit = (event) => {
        event.preventDefault();
        this.props.onSubmit(this.state.input);
        this.setState({ input: "" });
    };

    render() {
        return (
            <header className="searchbar">
                <form className="form" onSubmit={this.handleSubmit}>
                    <input
                        className="input"
                        type="text"
                        autoComplete="off"
                        autoFocus
                        placeholder="Search images and photos"
                        value={this.state.input}
                        onChange={this.handleChange}
                    />
                    <button type="submit" className="button">Search</button>
                </form>
            </header>
        );
    }
}

export default Searchbar;
