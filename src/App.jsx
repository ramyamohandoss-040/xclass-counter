import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  onIncrement = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };

  onDecrement = () => {
    this.setState((prevState) => ({
      count: prevState.count - 1,
    }));
  };

  render() {
    return (
      <div className="container">
        <h1 className="header">Counter App</h1>
        <p className="count">Count: {this.state.count}</p>
        <div className="buttons">
          <button onClick={this.onIncrement}>Increment</button>
          <button onClick={this.onDecrement}>Decrement</button>
        </div>
      </div>
    );
  }
}

export default App;