import React, { Component } from 'react';
import './App.css';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';

// Produce data lives here in App so it can be passed as a prop
const produce = [
    { name: "Apple",    type: "Fruit"     },
    { name: "Banana",   type: "Fruit"     },
    { name: "Carrot",   type: "Vegetable" },
    { name: "Broccoli", type: "Vegetable" },
    { name: "Orange",   type: "Fruit"     },
    { name: "Spinach",  type: "Vegetable" }
];

class App extends Component {
    render() {
        return (
            <div className="App">
                {/* Module 1 — HelloWorld */}
                <HelloWorld />

                {/* Module 2 — Counter */}
                <Counter />

                {/* Module 3 + 4 — FilteredList receives the produce array as props */}
                <FilteredList items={produce} />
            </div>
        );
    }
}

export default App;
