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
contenedor.innerHTML += `
<div class="bg-zinc-900 border border-zinc-700 rounded-xl shadow p-4">
<h3 class="text-xl font-bold text-orange-500">
${el.titulo}
</h3>
<p>
${el.descripcion}
</p>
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