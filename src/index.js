import React from "react";
import ReactDOM from "react-dom/client";
import { pizzaData } from "./data";
import "./index.css";

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}
function Header() {
  return (
    <header className="header">
      <h1>Fast React Pizza Co.</h1>
    </header>
  );
}

function Menu() {
  return (
    <main className="menu">
      <h2>Our Menu</h2>
      <PizzaList />
    </main>
  );
}

function Pizza({ pizza }) {
  console.log(pizza);
  return (
    <li className={`pizza ${pizza.soldOut ? "sold-out" : ""}`}>
      <img src={pizza.photoName} alt={pizza.name} />
      <div>
        <h3>{pizza.name}</h3>
        <p>{pizza.ingredients}</p>
        <span>{pizza.soldOut ? "SOLD OUT" : pizza.price}</span>
      </div>
    </li>
  );
}

function PizzaList() {
  return (
    <ul className="pizzas">
      {pizzaData.map((pizzaItem) => (
        <Pizza pizza={pizzaItem} key={pizzaItem.name} />
      ))}
    </ul>
  );
}

function Footer() {
  const hour = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;
  const message = isOpen ? "We're currently open" : "We're closed now";

  return (
    <footer className="footer">
      <div className="order">
        <p>
          {new Date().toLocaleTimeString()} :: {message}
        </p>
        <button className="btn" disabled={isOpen}>
          Order
        </button>
      </div>
    </footer>
  );
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
