import React from 'react'
import ReactDOM from 'react-dom/client'

//Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap"

// index.css'
import '../styles/index.css'

// components
import Home from './components/Home';
import Timer from './components/Timer';

const root = ReactDOM.createRoot(document.getElementById('root'))
let contador = 0
setInterval(()=>{
  contador ++
  root.render(
    <Timer numero = {contador}/>
)
},1000)