import { Button } from "react-bootstrap";
export default function SearchItemModule(props) {
  return (
    <>
      <style type="text/css">
        {`
                .search-results-li {
            list-style-type: none;
            margin-bottom: 10px;
            padding: 10px;
            background: #fff;
            color: black;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            display: flex;
            align-items: center;
          }
          .search-item-image {
            width: 60px;
            height: 60px;
            object-fit: cover;
            border-radius: 4px;
            margin-right: 12px;
          }
          .search-item-info {
            flex: 1;
          }
          .search-item-title {
            font-weight: bold;
            margin-bottom: 4px;
          }
          .search-item-meta {
            font-size: 0.9em;
            color: #555;
          }
            `}
      </style>
      <li key={props.searchItemId} className="search-results-li">
        <img className="search-item-image" alt="" src={props.searchItemImage} />
        <div className="search-item-info">
          <div className="search-item-title">
            {props.searchItemName} | {props.searchItemArtist}
          </div>
          <div className="search-item-meta">
            <span>
              <b>Country:</b> {props.searchItemCountry}
            </span>{" "}
            |{" "}
            <span>
              <b>Media:</b> {props.searchItemMedia}
            </span>{" "}
            |{" "}
            <span>
              <b>Released:</b>
              {props.searchItemReleaseDate
                ? new Date(props.searchItemReleaseDate).toLocaleDateString()
                : "N/A"}
            </span>
            {props.searchItemAlbum && (
              <>
                {" "}
                |{" "}
                <span>
                  <b>Album:</b> {props.searchItemAlbum}
                </span>
              </>
            )}
          </div>
        </div>
        {props.isFavourite ? ( // Depending on isFavourite, the button may or may not be disabled
          <Button
            size="sm"
            variant="danger"
            onClick={props.onRemoveFromFavourites}
          >
            −
          </Button>
        ) : (
          <Button
            size="sm"
            variant="primary"
            onClick={props.onAddToFavourites}
            disabled={props.disabled}
          >
            +
          </Button>
        )}
      </li>
    </>
  );
}
