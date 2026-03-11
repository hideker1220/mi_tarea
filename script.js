const { useState } = React;

function App(){

const [contactos,setContactos] = useState([]);

function agregar(){

const nombre = document.getElementById("nombre").value;

const nuevo = {nombre};

setContactos([...contactos,nuevo]);

}

return(

<div>

<h2>Agregar contacto</h2>

<input id="nombre" placeholder="Nombre"/>

<button onClick={agregar}>Agregar</button>

<h2>Lista</h2>

<ul>

{contactos.map((c,i)=>(

<li key={i}>{c.nombre}</li>

))}

</ul>

</div>

);

}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);