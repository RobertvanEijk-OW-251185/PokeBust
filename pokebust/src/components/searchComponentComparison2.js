import "../componentStyling/pokeGrid.css";

export const SearchBar2 = ({ value, onChange }) => {
	return (
		<div className="input-wrapper2">
			<input
				className="searchField"
				placeholder="Search..."
				value={value}
				onChange={onChange}
			/>
		</div>
	);
};

export default SearchBar2;
