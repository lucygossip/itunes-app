import { Container, Row } from "react-bootstrap";
import Search from "../components/Search";
import FavouritesList from "../components/FavouritesList";
import { useState /* useEffect */ } from "react";

export default function Home({ token }) {
  const [favourites, setFavourites] = useState([]);
  const handleFavourites = (item) => {
    setFavourites([...favourites, item]);
  };

  // Define handle remove from favourites function
  const handleRemoveFromFavourites = (id) => {
    setFavourites(
      favourites.filter(
        //Filter the favourites array to remove the relevant item
        (item) => (item.trackId || item.collectionId || item.id) !== id,
      ),
    );
  };

  /* // Used for testing
  useEffect(() => {
    console.log(favourites);
  }, [favourites]);
  */
  return (
    <Container fluid>
      <Row>
        <Search
          handleFavourites={handleFavourites}
          favourites={favourites}
          token={token}
        />
        <FavouritesList
          favourites={favourites}
          handleRemoveFromFavourites={handleRemoveFromFavourites}
        />
      </Row>
    </Container>
  );
}
