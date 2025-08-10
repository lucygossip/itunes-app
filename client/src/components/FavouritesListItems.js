import SearchItemModule from "./SearchItemModule";

// Define favourites list itemes and take in props
export default function FavouritesListItems(props) {
  const { favourites, handleRemoveFromFavourites } = props; // This enables the favourites list to communicate with parent
  const renderList =
    favourites.length > 0 // Only map if there is at least one item in favourites list
      ? favourites.map((item) => (
          <SearchItemModule
            key={item.trackId || item.collectionId || item.id} // iTunes results may have different IDs
            searchItemId={item.trackId || item.collectionId || item.id}
            searchItemName={item.trackName || item.collectionName || item.name}
            searchItemImage={item.artworkUrl100 || item.image}
            searchItemCountry={item.country}
            searchItemMedia={item.kind || item.media}
            searchItemArtist={item.artistName || item.authorName}
            searchItemReleaseDate={item.releaseDate}
            onRemoveFromFavourites={() =>
              handleRemoveFromFavourites(
                item.trackId || item.collectionId || item.id,
              )
            }
            isFavourite={true} // This means the item will get a "remove from favourites" button rather than add
          />
        ))
      : null;

  return (
    <>
      <ul className="search-results-ul mb-3">{renderList}</ul>
    </>
  );
}
