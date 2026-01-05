import './Item.css';
import List from "./List";
import { useState, useEffect } from "react";

function Item() {

  const [list, setList] = useState(() => {
    const saved = localStorage.getItem("list");
    return saved ? JSON.parse(saved) : [];
  });

  const [userInput, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("list", JSON.stringify(list));
  }, [list]);

  const addItem = () => {
    if (!userInput.trim()) return;
    setList([...list, userInput]);
    setInput("");
  };

  const deleteItem = (idx) => {
    const updated = list.filter((_, index) => index !== idx);
    setList(updated);
  };

  return (
    <div className="App">
      <header className="App-header">
        To-do List

        <div className="container">
          <input 
            placeholder="add"
            value={userInput}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={addItem}>Add</button>
        </div>

        <List list={list} deleteItem={deleteItem}/>
      </header>
    </div>
  );
}

export default Item;
