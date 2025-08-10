import { Col } from "react-bootstrap";
import FavouritesListItems from "./FavouritesListItems";

// Define favourites list and take in props
export default function FavouritesList(props) {
  return (
    // Define styling
    <>
      <style type="text/css">
        {`
    .bg-pale {
        background-color: #bdf;
        color: black;
    }
    `}
      </style>
      <Col xs="12" lg="6" className="bg-pale">
        <h2 className="my-4">Favourites List</h2>
        <FavouritesListItems
          favourites={props.favourites} // Pass props into favourites list items
          handleRemoveFromFavourites={props.handleRemoveFromFavourites}
        />
      </Col>
    </>
  );
}
