import logo from './logo.svg';
import './App.css';
import Headear from './components/Headear';
import { TodoList } from './components/TodoList';

function App() {
  return (
    <div className="App">
      <Headear/>
      <TodoList/>
    </div>
  );
}

export default App;
