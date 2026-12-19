import React , {useState} from 'react';

const ColourPicker = () => {
    const [colour, setColour] = useState('#FFFFFF');

    const handleColourChange = (event) => {
        setColour(event.target.value);
    };
    return (
        <div className= "colour-picker-container">
            <h1>Colour Picker</h1>

            {/*Any CSS property in java script must be written in camelCase and must be in a object -style={{property}} */}
            
            <div className="colour-display" style={{ backgroundColor: colour, marginBottom: '20px' }}
            >
                <p>Selected Colour: {colour} </p>
            </div>
            <label >Select a color :</label>
            <input type="color" value={colour} onChange={handleColourChange} />
        </div>
    );
};

export default ColourPicker;