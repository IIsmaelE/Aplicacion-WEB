const API_URL =
"/api/multimedia";
const formulario =
document.getElementById(
"formulario"
);
const contenedor =
document.getElementById(
"contenedor"
);

formulario.addEventListener(
"submit",
async (e)=>{
e.preventDefault();
const datos =
new FormData(formulario);
await fetch(
API_URL,
{
method:"POST",
body:datos
}
);
formulario.reset();
cargarDatos();
}
);

async function cargarDatos(){
const res =
await fetch(API_URL);
const elementos =
await res.json();
contenedor.innerHTML = "";

elementos.forEach(el=>{

const etiquetas =
(el.tags || [])
.map(tag =>
`<span class="bg-orange-600 px-2 py-1 rounded text-sm">${tag}</span>`
)
.join("");

contenedor.innerHTML += `
<div class="bg-zinc-900 border border-zinc-700 rounded-xl shadow p-4">
<h3 class="text-xl font-bold text-orange-500">
${el.titulo}
</h3>
<p>
${el.descripcion}
</p>

<div class="flex flex-wrap gap-2 mt-2 mb-2">
${etiquetas}
</div>

<img
src="${el.imagenUrl}"
class="w-full h-48 object-cover rounded my-3">
<audio
controls
class="w-full">
<source
src="${el.audioUrl}">
</audio>
<div
class="mt-3 flex gap-2">

<button
onclick="editar(
'${el._id}',
'${el.titulo}',
'${el.descripcion}',
'${(el.tags || []).join(",")}'
)"
class="bg-orange-600 text-white px-3 py-2 rounded">
Editar
</button>

<button
onclick="cambiarArchivos('${el._id}')"
class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded">

Editar Archivos

</button>

<button
onclick="eliminar('${el._id}')"
class="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded">
Eliminar
</button>
</div>
</div>
`;
});
}

async function eliminar(id){
await fetch(
`${API_URL}/${id}`,
{
method:"DELETE"
}
);
cargarDatos();
}
cargarDatos();


async function editar(
id,
tituloActual,
descripcionActual,
tagsActuales
){
const titulo =
prompt(
"Nuevo título:",
tituloActual
);
if(!titulo) return;
const descripcion =
prompt(
"Nueva descripción:",
descripcionActual
);
const tags =
prompt(
"Tags separados por comas:",
tagsActuales
);
await fetch(
`${API_URL}/${id}`,
{
method:"PUT",
headers:{
"Content-Type":
"application/json"
},
body:JSON.stringify({
titulo,
descripcion,
tags
})
}
);
cargarDatos();
}



async function cambiarArchivos(id){

const imagenInput =
document.createElement("input");

imagenInput.type = "file";
imagenInput.accept = "image/*";

imagenInput.onchange = async ()=>{

const audioInput =
document.createElement("input");

audioInput.type = "file";
audioInput.accept = "audio/*";

audioInput.onchange = async ()=>{

const datos =
new FormData();

if(imagenInput.files[0]){

datos.append(
"imagen",
imagenInput.files[0]
);

}

if(audioInput.files[0]){

datos.append(
"audio",
audioInput.files[0]
);

}

await fetch(

`${API_URL}/archivos/${id}`,

{
method:"PUT",
body:datos
}

);

cargarDatos();

};

audioInput.click();

};

imagenInput.click();

}