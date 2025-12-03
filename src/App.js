import { Component } from "react";
import "./App.css";
import Searchbar from "./components/Searchbar/Searchbar";
import ImageGallery from "./components/ImageGallery/ImageGallery";
import Button from "./components/Button/Button";
import Loader from "./components/Loader/Loader";
import Modal from "./components/Modal/Modal";

const API_KEY = "51401289-2bd7732f7134c90fec2a6586b";
const PER_PAGE = 12;

class App extends Component {
  state = {
    images: [],
    query: "nature",
    page: 1,
    loading: false,
    showModal: false,
    modalImage: "",
  };

  componentDidMount() {
    this.fetchImages();
  }

  fetchImages = () => {
    const { query, page } = this.state;
    this.setState({ loading: true });
    fetch(
      `https://pixabay.com/api/?q=${query}&page=${page}&key=${API_KEY}&image_type=photo&orientation=horizontal&per_page=${PER_PAGE}`
    )
      .then((res) => res.json())
      .then((data) => {
        this.setState((prevState) => ({
          images: page === 1 ? data.hits : [...prevState.images, ...data.hits],
        }));
      })
      .finally(() => this.setState({ loading: false }));
  };

  handleSearchSubmit = (query) => {
    this.setState({ query, page: 1, images: [] }, () => this.fetchImages());
  };

  handleLoadMore = () => {
    this.setState(
      (prevState) => ({ page: prevState.page + 1 }),
      () => this.fetchImages()
    );
  };

  openModal = (largeImageURL) => {
    this.setState({ showModal: true, modalImage: largeImageURL });
  };

  closeModal = () => {
    this.setState({ showModal: false, modalImage: "" });
  };

  render() {
    const { images, loading, showModal, modalImage } = this.state;
    return (
      <div className="App">
        <Searchbar onSubmit={this.handleSearchSubmit} />
        <ImageGallery images={images} onImageClick={this.openModal} />
        {loading && <Loader />}
        {images.length > 0 && !loading && <Button onClick={this.handleLoadMore} />}
        {showModal && <Modal src={modalImage} onClose={this.closeModal} />}
      </div>
    );
  }
}

export default App;
