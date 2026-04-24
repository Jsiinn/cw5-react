import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

class FilteredList extends Component {
    constructor(props) {
        super(props);

        // TODO 1: State holds the search text and the selected type filter
        this.state = {
            search: "",
            type: "All"   // TODO 1 ✅ — added "type" state, default "All"
        };
    }

    // Called on every keystroke in the search box
    onSearch = (event) => {
        this.setState({ search: event.target.value.toLowerCase() });
    }

    // TODO 2: Save the chosen dropdown option to "type" in state
    onFilter = (eventKey) => {
        this.setState({ type: eventKey });
    }

    // TODO 3: Item passes only when BOTH the search text and type match
    filterItem = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .search(this.state.search) !== -1;
        const matchesType = this.state.type === "All"
            || item.type === this.state.type;
        return matchesSearch && matchesType;
    }

    render() {
        // Run every item through the filter, then pass the survivors to List
        const filteredItems = this.props.items.filter(this.filterItem);

        return (
            <div>
                {/* Search input — controlled by onSearch */}
                <input
                    type="text"
                    placeholder="Search..."
                    onChange={this.onSearch}
                />

                {/* TODO 4: Dropdown with All / Fruit / Vegetable options */}
                <DropdownButton title="Filter" onSelect={this.onFilter}>
                    <MenuItem eventKey="All">All</MenuItem>
                    <MenuItem eventKey="Fruit">Fruit</MenuItem>
                    <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
                </DropdownButton>

                {/* Pass filtered results down to List via props */}
                <List items={filteredItems} />
            </div>
        );
    }
}

export default FilteredList;
