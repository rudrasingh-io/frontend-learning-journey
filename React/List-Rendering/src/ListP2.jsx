import PropTypes from 'prop-types' ;
function List(props) {
  const itemsList = props.items; // Accessing the items prop i.e our food array

  //Now list is a reusable component. So we can use it to render any list by passing different props.

 const listItems = itemsList.map((item) => 
    <li key={item.name}>{item.name} - {item.calories} calories</li>
  ); // Mapping through the array to create list items with unique keys

  return (
    <div className="list-container">
      <h2 className="list-title">{props.category} List</h2>
      <ul className ="list-items">
        {listItems}
      </ul>
    </div>
  );
}
List.propTypes = {
    category: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.number.isRequired,
        name: PropTypes.string.isRequired,
        calories: PropTypes.number.isRequired,
    }))
}
{
    List.defaultProps = {
        category: 'Food Items',
        items: []
    }
}
export default List;