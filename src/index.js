import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';
import App from './App';
import Home from './Home';
import JogoDaVelha from './projects/JogoDaVelha/JogoDaVelha';
import Calculadora from './projects/Calculadora/Calculadora';
import Cep from './projects/Cep/Cep';
import CepInfo from './projects/Cep/CepInfo';
import Media from './projects/Media/Media';
import MediaSearch from './projects/Media/MediaSearch';
import reportWebVitals from './reportWebVitals';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route path='/' element={<Home />} />
          <Route path='/jogo-da-velha' element={<JogoDaVelha />} />
          <Route path='/calculadora' element={<Calculadora />} />
          <Route path='/consulta-de-enderecos' element={<Cep />} />
          <Route path='/consulta-de-enderecos/search' element={<CepInfo />} />
          <Route path='/filmes-series' element={<Media />} />
          <Route path='/filmes-series/search' element={<MediaSearch />}/>
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

reportWebVitals();