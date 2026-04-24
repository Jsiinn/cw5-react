import React, { Component } from 'react';

class Counter extends Component {
    constructor(props) {
        super(props);

        this.state = {
            count: 5
        };
    }

    // TODO 1: incrementCount uses setState() to add 1 to the current count
    incrementCount = () => {
        this.setState({
            count: this.state.count + 1
        });
    }

    render() {
        return (
            <div className="counter">
                {/* TODO 2: Display the current count from state */}
                <p>{this.state.count}</p>

                {/* TODO 3: Button calls incrementCount on click */}
                <button onClick={this.incrementCount}>
                    Increment
                </button>
            </div>
        );
    }
}

export default Counter;
