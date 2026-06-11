
import Itemlist from './components/Itemname';
import Billpage from "./components/Billpage";
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Itemlist/>}/>
        <Route path="/bill" element={<Billpage/>}/>
      </Routes>
    </Router>
  )
}

export default App
