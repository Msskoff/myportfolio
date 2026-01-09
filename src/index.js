import React from 'react';
import {BrowserRouter} from "react-router-dom"
import ReactDOM from 'react-dom/client';
import './index.css';
import { Suspense } from "react";
import Chargement from './components/Chargement';
import App from './App';
import reportWebVitals from './reportWebVitals';
import emailjs from 'emailjs-com';

emailjs.init('KeTakkDtRc2m2qnjm'); 

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Suspense fallback = {<Chargement />}>
        <App />
      </Suspense>
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
