import React, { Component, useState } from "react";

// Class Component
class CounterClass extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <h2>Class Counter: {this.state.count}</h2>
        <button onClick={this.increment}>Increase</button>
      </div>
    );
  }
}

// Functional Component
function CounterFunction() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Function Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

// Main App
function App() {
  return (
    <div>
      <h1>Simple Counter Example</h1>
      <CounterClass />
      <CounterFunction />
    </div>
  );
}

export default App;
