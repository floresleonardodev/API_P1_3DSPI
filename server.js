import express, { response } from "express";
import cors from "cors";
import dotenv from "dotenv";



const app = express();
app.use(cors());

dotenv.config();

app.use("/assets", express.static("assets"));
 
let usuarios = [
    {
    id: 1,
    nome:"Tonin do Pneu",
    nacionalidade: "Brasileiro",
    emprego: "Mecanico"
    
},
{
    id: 2,
    nome:"Davi",
    nacionalidade: "Brasileiro",
    emprego: "Estudante"
},
{
    id: 3,
    nome:"Simas, dono da loja Turbo",
    nacionalidade: "Brasileiro",
    emprego: "Dono de Loja"
},
{
    id: 4,
    nome: "Guilherme",
    nacionalidade:"Impossível de Identificar",
    emprego: "Estudante"
},
{
    id: 5,
    nome: "Gustavo do Pneu",
    nacionalidade: "Brasileiro",
    emprego: "Mecanico"
},
{
    id: 6,
    nome:"Carlos",
    nacionalidade: "Brasileiro",
    emprego: "Motorista"
},
{
    id: 7,
    nome:"Fernanda",
    nacionalidade: "Brasileira",
    emprego: "Enfermeira"
},
{
    id: 8,
    nome:"João do Pastel",
    nacionalidade: "Brasileiro",
    emprego: "Vendedor"
},
{
    id: 9,
    nome:"Marcos",
    nacionalidade: "Argentino",
    emprego: "Jogador"
},
{
    id: 10,
    nome:"Patrícia",
    nacionalidade: "Brasileira",
    emprego: "Professora"
},
{
    id: 11,
    nome:"Ricardao",
    nacionalidade: "Brasileiro",
    emprego: "Mecanico"
},
{
    id: 12,
    nome:"Juliana",
    nacionalidade: "Brasileira",
    emprego: "Estudante"
},
{
    id: 13,
    nome:"Pedro",
    nacionalidade: "Português",
    emprego: "Engenheiro"
},
{
    id: 14,
    nome:"Lucas",
    nacionalidade: "Brasileiro",
    emprego: "Estudante"
},
{
    id: 15,
    nome:"Ana",
    nacionalidade: "Brasileira",
    emprego: "Mecanico"
}
];

let gatos = [
    {
        id: 1,
        especie: "Gato Gordo",
        raca: "branco",
        imagem: "http://127.0.0.1:8000/assets/gato1.webp",
    },
    {
        id: 2,
        especie: "Gato Magro",
        raca: "preto",
        imagem: "http://127.0.0.1:8000/assets/gato2.jpeg",
    },
    {
        id: 3,
        especie: "Gato Gordo",
        raca: "cinza",
        imagem: "http://127.0.0.1:8000/assets/gato3.webp",
    },
    {
        id: 4,
        especie: "Gato Pequeno",
        raca: "branco",
        imagem: "http://127.0.0.1:8000/assets/gato4.jpeg",
    },
    {
        id: 5,
        especie: "Gato Bravo",
        raca: "rajado",
        imagem: "http://127.0.0.1:8000/assets/gato5.jpeg",
    },
    {
        id: 6,
        especie: "Gato Dorminhoco",
        raca: "preto",
        imagem: "http://127.0.0.1:8000/assets/gato6.webp",
    },
    {
        id: 7,
        especie: "Gato Gordo",
        raca: "laranja",
        imagem: "http://127.0.0.1:8000/assets/gato7.jpeg",
    },
    {
        id: 8,
        especie: "Gato Pequeno",
        raca: "cinza",
        imagem: "http://127.0.0.1:8000/assets/gato8.jpeg",
    },
    {
        id: 9,
        especie: "Gato Bravo",
        raca: "branco",
        imagem: "http://127.0.0.1:8000/assets/gato9.jpeg",
    },
    {
        id: 10,
        especie: "Gato Magro",
        raca: "rajado",
        imagem: "http://127.0.0.1:8000/assets/gato10.webp",
    },
    {
        id: 11,
        especie: "Gato Dorminhoco",
        raca: "laranja",
        imagem: "http://127.0.0.1:8000/assets/gato11.avif",
    },
    {
        id: 12,
        especie: "Gato Gordo",
        raca: "preto",
        imagem: "http://127.0.0.1:8000/assets/gato12.webp",
    },
    {
        id: 13,
        especie: "Gato Pequeno",
        raca: "branco",
        imagem: "http://127.0.0.1:8000/assets/gato13.png",
    },
    {
        id: 14,
        especie: "Gato Bravo",
        raca: "cinza",
        imagem: "http://127.0.0.1:8000/assets/gato14.jpeg",
    },
    {
        id: 15,
        especie: "Gato Dorminhoco",
        raca: "rajado",
        imagem: "http://127.0.0.1:8000/assets/gato15.jpeg",
    }
];
 
app.get("/", (request, response) =>{
    response.send("API de recuperação de users funcionando!");
});

app.get("/usuarios", (request, response) => {
    response.json(usuarios);
});

app.get("/gatos", (request, response)=> {
    response.json(gatos);
});
 
app.get("/usuario/:id", (request, response) => {
    const id = parseInt(request.params.id);
    const usuario = usuarios.find(u => u.id === id);
 
    if (!usuario) {
        return response.status(404).
        json({
            mensagem: "usuario não localizado!"
        });
    }
 
    response.json(usuario);
});

app.get("/gatos/:id", (request, response) => {
    const id = parseInt(request.params.id);
    const gato = gatos.find(u=> u.id ===id);

    if(!gato) {
        return response.status(404).
        json({
            mensagem: "gato não localizado!"
        });
    }
    response.json(gato);
})

app.get("/gatos/raca/:raca", (request, response)=>{
    const raca = request.params.raca.toLowerCase();
    const gatosPorRaça = gatos.filter(u => u.raca.toLowerCase() === raca);

    if (gatosPorRaça.length ===0) {
        return response.status(404).
        json({
            mensagem: "nenhum gato encontrado com essa raca!"
        });
    }
    response.json(gatosPorRaça);
});

app.get("/gatos/especie/:especie", (request, response)=>{
    const especie = request.params.especie.toLowerCase();
    const gatosPorEspécie = gatos.filter(u => u.especie.toLowerCase() === especie);

    if (gatosPorEspécie.length ===0) {
        return response.status(404).
        json({
            mensagem: "nenhum gato encontrado com essa especie!"
        });
    }
    response.json(gatosPorEspécie);
});

app.get("/usuarios/emprego/:emprego", (request, response) => {
    const emprego = request.params.emprego.toLowerCase();
    const usuariosPorEmprego = usuarios.filter(u => u.emprego.toLowerCase() === emprego);

    if (usuariosPorEmprego.length === 0) {
        return response.status(404).
        json({
            mensagem: "nenhum usuário encontrado com esse emprego!"
        });
    }
    response.json(usuariosPorEmprego);

});

app.get("/usuarios/nacionalidade/:nacionalidade", (request, response) => {
    const nacionalidade = request.params.nacionalidade.toLowerCase();
    const usuariosPorNacionalidade = usuarios.filter(u => u.nacionalidade.toLowerCase() === nacionalidade);

    if (usuariosPorNacionalidade.length === 0) {
        return response.status(404).
        json({
            mensagem: "nenhum usuário encontrado com essa nacionalidade!"
        });
    }

    response.json(usuariosPorNacionalidade);
});



app.listen(process.env.PORT, () => {
    console.log(`servidor rodando: http://127.0.0.1:${process.env.PORT}`);
})

