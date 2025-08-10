import { Row, Col, Form, Button } from "react-bootstrap";
import SearchItemModule from "./SearchItemModule";
import axios from "axios";
import { useState } from "react";

// Define search component and accept state from parent
export default function Search({ favourites, handleFavourites, token }) {
  const [inputValue, setInputValue] = useState(""); // Track value of search term
  const [selected, setSelected] = useState("all"); // Track selected category
  const [results, setResults] = useState([]); // Use to set the results

  /* // Testing only
    const results= [ {
        id: 1,
        name: "Title Here",
        image: "https://thumbs.dreamstime.com/b/compact-disc-15295236.jpg",
        country: "UK",
        media: "Music"
    },
    {
        id: 2,
        name: "Title Here",
        image: "https://thumbs.dreamstime.com/b/compact-disc-15295236.jpg",
        country: "UK",
        media: "Music"
    }
];
*/

  // Function to handle submit
  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const res = await axios.get(
        `http://localhost:8080/api/media?item=${encodeURIComponent(inputValue)}&category=${encodeURIComponent(selected)}&limit=25`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      if (res.data.success) {
        setResults(res.data.results);
      } else {
        setResults([]);
      }
    } catch (error) {
      console.error(error);
      setResults([]);
    }
  }

  // Map list items
  const renderList = results.map((item) => {
    const itemId = item.trackId || item.collectionId || item.id;

    // Check if item is in favourites list (if yes, the add to favourites button will be disabled)
    const isInFavourites = favourites.some(
      (fav) => (fav.trackId || fav.collectionId || fav.id) === itemId,
    );

    return (
      <SearchItemModule
        key={itemId}
        searchItemId={itemId}
        searchItemName={item.trackName || item.collectionName || item.name}
        searchItemImage={item.artworkUrl100 || item.image}
        searchItemCountry={item.country}
        searchItemMedia={item.kind || item.media}
        searchItemArtist={item.artistName || item.authorName}
        searchItemReleaseDate={item.releaseDate}
        searchItemAlbum={item.collectionName}
        onAddToFavourites={() => handleFavourites(item)}
        disabled={isInFavourites} // If item is in favourites list, the add to favourites button gets disabled to prevent duplicates
      />
    );
  });

  return (
    <>
      <style type="text/css">
        {`
    .bg-navy {
      background-color: #136;
      color: white;
    }
      .search-results-ul {
      padding: 0;
      margin: 0;
      }
      .full-height {
            min-height: 100vh;
      }
    `}
      </style>
      <Col xs="12" lg="6" className="full-height bg-navy">
        <h2 className="my-4">Find Media</h2>
        <Form>
          <Row className="align-items-end justify-content-center">
            <Col xs="12" md="4" lg="3">
              <Form.Group className="mb-3">
                <Form.Label>Search</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Search"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)} // Tracks input value
                />
              </Form.Group>
            </Col>
            <Col xs="12" md="4" lg="3">
              <Form.Group className="mb-3">
                <Form.Label>Category</Form.Label>
                <Form.Select
                  aria-label="Default select example"
                  value={selected}
                  onChange={(e) => setSelected(e.target.value)} // Tracks selected category
                >
                  <option value="all">All</option>
                  <option value="movie">Movie</option>
                  <option value="podcast">Podcast</option>
                  <option value="musicVideo">Music Video</option>
                  <option value="music">Music</option>
                  <option value="audiobook">Audiobook</option>
                  <option value="shortFilm">Short Film</option>
                  <option value="tvShow">TV show</option>
                  <option value="software">Software</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col xs="12" md="4" lg="3">
              <Form.Group className="mb-3">
                <Button
                  type="submit"
                  onClick={(e) => {
                    handleSubmit(e);
                  }}
                >
                  Submit
                </Button>
              </Form.Group>
            </Col>
          </Row>
        </Form>
        <Row>
          <Col>
            <h2 className="my-4">Results</h2>
            <ul className="search-results-ul mb-3">{renderList}</ul>
          </Col>
        </Row>
      </Col>
    </>
  );
}
