import "./App.css";
import Timer from "./Components/useEffect";
import FavoriteColor from "./Components/useState";
import Parent from "./Components/component";
import Car from "./Components/classcomponent";
import Routing from "./Components/Routing";
import ArrowFunction from "./Components/arrowfunction";


function App() {
  return (
    <div>
      <Routing /> 
      <hr />
       <Timer />
      <FavoriteColor />
      <Parent />
      <Car />
      <ArrowFunction />
    </div>
  );
}

export default App;
