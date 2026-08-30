import ContentPage from './pages/ContentPage/ContentPage';
import FormPage from './pages/FormPage/FormPage';
import MediaPage from './pages/MediaPage/MediaPage';
import "./App.css"
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Searchbar from './components/Searchbar/Searchbar';

function App() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                  <Route path='/' element={<MediaPage/>} />
                  <Route path="/add-content" element={<FormPage/>}/>
                  <Route path='/watching' element={<MediaPage status='watching' />} />
                  <Route path='/to-watch' element={<MediaPage status='to-watch' />} />
                  <Route path='/watched' element={<MediaPage status='watched' />} />
                  <Route path='/dropped' element={<MediaPage status='dropped' />} />
                  <Route path='/page' element={<ContentPage/>} />
                  <Route path='/add-newlist-form' element={<Searchbar />} />
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App
