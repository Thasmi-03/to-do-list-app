import './App.css';
import TodoApp from './components/TodoApp'; 
import { Routes, Route } from 'react-router-dom'; 

function App() {
  return (
    <Routes>
      <Route path="/" element={<TodoApp />} />
    </Routes>
  );
}

export default App;
