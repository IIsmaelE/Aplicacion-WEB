require("dotenv").config();
const express =
require("express");
const mongoose =
require("mongoose");
const multer =
require("multer");
const path =
require("path");
const Multimedia =
require("./models/multimedia");
const app =
express();
app.use(express.json());
app.use(
express.urlencoded({
extended:true
})
);
app.use(
express.static("public")
);
mongoose.connect(
process.env.MONGO_URI
)
.then(()=>{
console.log(
"MongoDB conectado"
);
})
.catch(console.error);


const storage =
multer.diskStorage({
destination:
(req,file,cb)=>{
if(
file.mimetype.startsWith(
"image"
)
){
cb(
null,
"public/imagenes"
);
}else{
cb(
null,
"public/audios"
);
}
},
filename:
(req,file,cb)=>{
cb(
null,
Date.now()
+
"-"
+
file.originalname
)
}
});
const upload =
multer({
storage
});


app.post(
"/api/multimedia",
upload.fields([
{
name:"imagen",
maxCount:1
},
{
name:"audio",
maxCount:1
}
]),
async(req,res)=>{
try{
const nuevo =
new Multimedia({
titulo:
req.body.titulo,
descripcion:
req.body.descripcion,
imagenUrl:
"/imagenes/"
+
req.files.imagen[0]
.filename,
audioUrl:
"/audios/"
+
req.files.audio[0]
.filename,
tags:
req.body.tags
?
req.body.tags
.split(",")
:
[]
});
await nuevo.save();
res.json(nuevo);
}catch(error){
res.status(500)
.json(error);
}
});


app.get(
"/api/multimedia",
async(req,res)=>{
const datos =
await Multimedia.find();
res.json(datos);
});


app.delete(
"/api/multimedia/:id",
async(req,res)=>{
await Multimedia
.findByIdAndDelete(
req.params.id
);
res.json({
mensaje:
"Eliminado"
});
});


const PORT =
process.env.PORT || 3000;
app.listen(
PORT,
()=>{
console.log(
`Servidor ${PORT}`
);
}
);


app.put(
"/api/multimedia/:id",
async(req,res)=>{
try{
const actualizado =
await Multimedia.findByIdAndUpdate(
req.params.id,
{
titulo:req.body.titulo,
descripcion:req.body.descripcion,
tags:req.body.tags
? req.body.tags.split(",")
: []
},
{
new:true
}
);
res.json(actualizado);
}catch(error){
res.status(500).json(error);
}
});



app.put(
"/api/multimedia/archivos/:id",

upload.fields([
{
name:"imagen",
maxCount:1
},
{
name:"audio",
maxCount:1
}
]),

async(req,res)=>{

try{

const cambios = {};

if(req.files.imagen){

cambios.imagenUrl =
"/imagenes/" +
req.files.imagen[0].filename;

}

if(req.files.audio){

cambios.audioUrl =
"/audios/" +
req.files.audio[0].filename;

}

const actualizado =
await Multimedia.findByIdAndUpdate(

req.params.id,

cambios,

{ new:true }

);

res.json(actualizado);

}catch(error){

res.status(500).json(error);

}

});