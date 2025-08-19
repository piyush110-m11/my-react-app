import logo from './logo.svg';
import './App.css';
import Header from './Header';
import "bootstrap/dist/css/bootstrap.css"
import "bootstrap/dist/js/bootstrap"
import Button from './Button';
import Card from './Card';


function App() {
  const handleClick =()=> alert("Button Clicked!");
  return (
    <div>
      <Header email="piyush@gmail.com">Hello world</Header>
      <button onClick={handleClick}>Click Me</button>
      <div><Card name="Piyush" age="20" bio="Engineer"/>
      <Card name="Saini" age="23" bio="Doctor"/>
      <Card name="Santosh" age="19" bio="Student"/></div>
      </div>
  );
}

export default App;

