
import FormPage from './pages/FormPage/FormPage';
import MediaPage from './pages/MediaPage/MediaPage';
import "./App.css";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Searchbar from './components/Searchbar/Searchbar';
import { useEffect, useState } from 'react';
import "./components/Theme/Theme.css"

function App() {
    const [theme, setTheme] = useState<string>("ethereal-glow");

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);


    function changeTheme(event: React.MouseEvent<HTMLButtonElement>) {
        const element = event.currentTarget;

        const color = String(element.getAttribute("class"));

        setTheme(color);
    }

    return (
        <div className="app-theme" data-theme={theme}>
            <BrowserRouter>
                <Routes>
                  <Route path='/' element={<MediaPage changeTheme={changeTheme}/>} />
                  <Route path="/add-content" element={<FormPage/>}/>
                  {/* Figure out how to link the dynamic path to the prop using useParams. */}
                  <Route path='/:status' element={<MediaPage changeTheme={changeTheme} />} />
                  <Route path='/add-newlist-form' element={<Searchbar />} />
                </Routes>
            </BrowserRouter>
        </div>
    );
}

export default App
