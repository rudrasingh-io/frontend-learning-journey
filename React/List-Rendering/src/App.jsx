import List from './ListP2.jsx'
function App() {
  //return(<List />)  --for List.jsx component

  //Will send all this data to ListP2 component as props
  const fruits = [{id: 1, 'name': 'Apple', 'calories': 95},
                  {id: 2, 'name': 'Banana', 'calories': "105"},
                  {id: 3, 'name': 'Cherry', 'calories': "50"}];
  //key should be unique. So using index as key is not a good practice. Better to use some unique property of the item itself.Here key is items and catogaries.
const vegetables = [{ id:6, name: 'Carrot', calories: 25},
                  { id:7, name: 'Broccoli', calories: 55},
                  { id:8, name: 'Spinach', calories: 20}];
  return (
    <div>
      <List items={fruits} category="Fruits" /> 
      {//Passing props to ListP2 component
      }
      <List items={vegetables} category="Vegetables" /> 
{//Passing different props to the same ListP2 component to render different list
  }

{//Conditional rendering example --shortcurcuting
}
    {fruits.length >0 ? <h3>We have {fruits.length} fruits available.</h3> : <h3>No fruits available.</h3>}
    {vegetables.length >0 ? <h3>We have {vegetables.length} vegetables available.</h3> : <h3>No vegetables available.</h3>}
    <div>
    {fruits.length > 0 ? <List items={fruits} category="Fruits" /> : <h3>No fruits available.</h3>}
    </div>
    <div>
      {vegetables.length > 0 && <List items={vegetables} category="Vegetables" />} {//shortcut for conditional rendering bu uising && operator IF both sides are true then only right side will be rendered i.e our condition should be true 
      }
    </div>
    </div>
  )
}
export default App
