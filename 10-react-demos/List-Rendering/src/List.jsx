function List() {

    // Define a static array of fruit names to render as list items.
    const fruits = ['Apple', 'Banana', 'Cherry', 'Date'];

    //IF there is a possibity that mutiple obj share the same name property, then we can use unique ids for key prop.

    //If we are pulling a data from an data base or an API, it is common to have unique ids for each item.
    const fruit2 = [{id: 1, name :'Apple' , calories: 95}, {id: 2, name :'Banana', calories: 105}, {id: 3, name :'Cherry', calories: 50}, {id: 4, name :'Date', calories: 277}];

/*Common Use Cases in React
        1)Rendering Lists: Transform array data into JSX elements
        2)Data Transformation: Convert data from one format to another
        3)Component Generation: Create multiple instances of components
*/
//Note: When using .map() in React, always remember to include a unique key prop when creating list elements to help React efficiently update the DOM.

    const listItems = fruits.map((fruit) => <li key={fruit}>{fruit}</li>);

    //Reacts wants a unique key prop for each item in a list to optimize rendering performance.

    //(a,b) => a-b  //Sorting based on ascending order //a is first element, b is second element using lexicographical order
    //and (a,b) => b-a  //Sorting based on descending order

    // fruit2.sort((a, b) => a.name.localeCompare(b.name)); //Sorting based on alphabetical ascending order

    // fruit2.sort((a, b) => b.calories - a.calories); //Sorting based on calories in descending order
    fruit2.sort((a, b) => b.name.localeCompare(a.name)); //Sorting based on alphabetical descending order

     const lowCalorieFruits = fruit2.filter(fruit => fruit.calories < 100); //Filtering fruits with less than 100 calories

    const listItems2 = fruit2.map((fruit) => 
                               <li key={fruit.id}>{fruit.name} - <b>{fruit.calories}</b> calories</li>);

    const listItems3 = lowCalorieFruits.map((lowCalorieFruit) => 
                       <li key={lowCalorieFruit.id}>{lowCalorieFruit.name} - <b>{lowCalorieFruit.calories}</b> calories</li>);

    // The component returns JSX: a container with a heading and an unordered list.
    return (
        <>
        <div>
            {/* Heading for the list */}
            <h2>Fruit List</h2>

            {/* 
              Render each fruit as a <li> by mapping over the array.
              JSX accepts an array of elements, so the result of map() will be rendered in order.
            */}
            <ul>
                {fruits.map((fruit, index) => (
                    // key lets React track each item between renders for efficient updates.
                    // Using the array index is acceptable for static lists, but if items
                    // can be added/removed/reordered, prefer a stable unique id instead.
                    <li key={index}>{fruit}</li>
                ))}
            </ul>
            {/* 
              JSX accepts an array of elements, so the result of map() will be rendered in order.
            */}
        </div>

        {fruits.join(', ')}
         {//Will give sentence of array elements with commas
        }

        <hr />

        {fruits} {
        //Will give sentence of array elements
        }

        <hr />
        {listItems /* Rendering the list items created earlier */}
        <hr />
        {listItems2 /* Rendering the list items created earlier */}
        <hr />
        {listItems3 /* Rendering the list items created earlier */}
        </>
    );
}
export default List;