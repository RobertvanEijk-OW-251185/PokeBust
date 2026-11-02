import "../componentStyling/pokeGrid.css";

export const SearchBar = ({ value, onChange }) => {
	return (
		<div className="input-wrapper">
			<input
				className="searchField"
				placeholder="Search..."
				value={value}
				onChange={onChange}
			/>
		</div>
	);
};

export default SearchBar;
