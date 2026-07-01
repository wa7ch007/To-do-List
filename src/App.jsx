import List from "./Lists";
import "./App.css";
import { TodosContext } from "./Contexts/todosContext";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";

const todosInitialState = [
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "asfgestghhzeshjxj geGg afwaedfaa",
    isCompleted: false
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "asfgestghhzeshjxj geGg afwaedfaa",
    isCompleted: false
  },
  {
    id: uuidv4(),
    title: "قراءة كتاب",
    details: "asfgestghhzeshjxj geGg afwaedfaa",
    isCompleted: false
  }
];

function App() {
  const [todos, setTodos] = useState(todosInitialState);
  return (
    <div style={{ background: "black" }}>
      <TodosContext.Provider value={{ todos, setTodos }}>
        <List />
      </TodosContext.Provider>
    </div>
  );
}

export default App;
