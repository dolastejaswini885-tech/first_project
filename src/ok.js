import React, { Component } from "react";
import './App.css';

class Greeting extends Component {
    render() {
        return <h1>Hello, {this.props.name}</h1>;
    }
}

function App() {s
    return (
        <>
        <h2>hello world </h2>
        <Greeting name="Tejaa" />
        <Greeting name="Prachi" />
        <Greeting name="Siddhi" />
        </>
    );
}

export default App;