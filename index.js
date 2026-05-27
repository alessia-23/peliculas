const express = require('express');
const mysql = require('mysql2');

const app = express();
const port = 3000;

//Permite recibir datos de formularios
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// CONEXIÓN A MYSQL

const connection = mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: 'root',
    database: 'cine',
    charset: 'utf8mb4',
    port: 3306
});

//verificar laconexión

connection.connect((err) => {

    if (err) {
        console.log('Error de conexión:', err);
        return;
    }

    console.log('Conectado a MySQL');

});



//mostrar pelicuas

app.get('/', (req, res) => {

    connection.query('SELECT * FROM peliculas', (err, resultados) => {

        if (err) {
            console.log(err);
            res.status(500).send('Error en consulta SQL');
            return;
        }

        let html = `

        <html>

        <head>

            <meta charset="UTF-8">

            <title>CRUD Películas</title>

            <style>

                body{
                    font-family: Arial, sans-serif;
                    background:#f7f7f7;
                    padding:40px;
                    color:#333;
                }

                h1{
                    text-align:center;
                    margin-bottom:30px;
                    color:#444;
                }

                form{
                    background:white;
                    padding:20px;
                    border-radius:8px;
                    margin-bottom:20px;
                    border:1px solid #ddd;
                }

                input{
                    padding:10px;
                    margin:5px;
                    border:1px solid #ccc;
                    border-radius:5px;
                }

                button{
                    padding:10px 15px;
                    background:#6c63ff;
                    color:white;
                    border:none;
                    border-radius:5px;
                    cursor:pointer;
                }

                button:hover{
                    background:#574fd6;
                }

                table{
                    width:100%;
                    border-collapse:collapse;
                    background:white;
                    border-radius:8px;
                    overflow:hidden;
                    border:1px solid #ddd;
                }

                th{
                    background:#6c63ff;
                    color:white;
                    padding:12px;
                }

                td{
                    padding:12px;
                    border-bottom:1px solid #eee;
                    text-align:center;
                }

                tr:hover{
                    background:#f5f5f5;
                }

                .acciones{
                    display:flex;
                    justify-content:center;
                    gap:8px;
                }

                .acciones a{
                    text-decoration:none;
                    padding:6px 10px;
                    border-radius:4px;
                    color:white;
                    font-size:14px;
                }

                .editar{
                    background:#ffb703;
                }

                .eliminar{
                    background:#e63946;
                }

            </style>

        </head>

        <body>

            <h1>Listas de Películas</h1>
            <p>Hecho por: Odaliz Balseca y Alessia Pérez</p>
            <form action="/guardar" method="POST">

                <input 
                    type="text" 
                    name="titulo" 
                    placeholder="Título" 
                    required
                >

                <input 
                    type="text" 
                    name="director" 
                    placeholder="Director" 
                    required
                >

                <input 
                    type="number" 
                    name="anio" 
                    placeholder="Año" 
                    required
                >

                <input 
                    type="text" 
                    name="genero" 
                    placeholder="Género" 
                    required
                >

                <button type="submit">
                    Guardar
                </button>

            </form>

            <table>

                <tr>

                    <th>ID</th>
                    <th>Título</th>
                    <th>Director</th>
                    <th>Año</th>
                    <th>Género</th>
                    <th>Acciones</th>

                </tr>
        `;

        resultados.forEach((pelicula) => {

            html += `

                <tr>

                    <td>${pelicula.id}</td>

                    <td>${pelicula.titulo}</td>

                    <td>${pelicula.director}</td>

                    <td>${pelicula.anio}</td>

                    <td>${pelicula.genero}</td>

                    <td>

                        <div class="acciones">

                            <a 
                                class="editar" 
                                href="/editar/${pelicula.id}"
                            >
                                Editar
                            </a>

                            <a 
                                class="eliminar" 
                                href="/eliminar/${pelicula.id}"
                            >
                                Eliminar
                            </a>

                        </div>

                    </td>

                </tr>

            `;
        });

        html += `

            </table>

        </body>

        </html>

        `;

        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.send(html);

    });

});



// GUARDAR PELÍCULA

app.post('/guardar', (req, res) => {

    const titulo = req.body.titulo;
    const director = req.body.director;
    const anio = req.body.anio;
    const genero = req.body.genero;

    const sql = `
        INSERT INTO peliculas(titulo, director, anio, genero)
        VALUES (?, ?, ?, ?)
    `;

    connection.query(
        sql,
        [titulo, director, anio, genero],
        (err) => {

            if (err) {
                console.log(err);
                return;
            }

            res.redirect('/');

        }
    );

});



// FORMULARIO EDITAR

app.get('/editar/:id', (req, res) => {

    const id = req.params.id;

    connection.query(
        'SELECT * FROM peliculas WHERE id=?',
        [id],
        (err, resultados) => {

            if (err) {
                console.log(err);
                return;
            }

            const pelicula = resultados[0];

            res.send(`

                <html>

                <head>

                    <meta charset="UTF-8">

                    <title>Editar Película</title>

                    <style>

                        body{
                            font-family: Arial, sans-serif;
                            background:#f7f7f7;
                            padding:40px;
                        }

                        form{
                            background:white;
                            padding:20px;
                            border-radius:8px;
                            width:350px;
                            border:1px solid #ddd;
                        }

                        input{
                            width:100%;
                            padding:10px;
                            margin:10px 0;
                            border:1px solid #ccc;
                            border-radius:5px;
                        }

                        button{
                            padding:10px 15px;
                            background:#6c63ff;
                            color:white;
                            border:none;
                            border-radius:5px;
                            cursor:pointer;
                        }

                        button:hover{
                            background:#574fd6;
                        }

                        a{
                            text-decoration:none;
                            color:#6c63ff;
                        }

                    </style>

                </head>

                <body>

                    <h1>Editar Película</h1>

                    <form action="/actualizar/${pelicula.id}" method="POST">

                        <input 
                            type="text"
                            name="titulo"
                            value="${pelicula.titulo}"
                            required
                        >

                        <input 
                            type="text"
                            name="director"
                            value="${pelicula.director}"
                            required
                        >

                        <input 
                            type="number"
                            name="anio"
                            value="${pelicula.anio}"
                            required
                        >

                        <input 
                            type="text"
                            name="genero"
                            value="${pelicula.genero}"
                            required
                        >

                        <button type="submit">
                            Actualizar
                        </button>

                    </form>

                    <br>

                    <a href="/">
                        Volver
                    </a>

                </body>

                </html>

            `);

        }
    );

});



// ACTUALIZAR PELÍCULA

app.post('/actualizar/:id', (req, res) => {

    const id = req.params.id;

    const titulo = req.body.titulo;
    const director = req.body.director;
    const anio = req.body.anio;
    const genero = req.body.genero;

    const sql = `
        UPDATE peliculas
        SET titulo=?, director=?, anio=?, genero=?
        WHERE id=?
    `;

    connection.query(
        sql,
        [titulo, director, anio, genero, id],
        (err) => {

            if (err) {
                console.log(err);
                return;
            }

            res.redirect('/');

        }
    );

});



// ELIMINAR PELÍCULA

app.get('/eliminar/:id', (req, res) => {

    const id = req.params.id;

    connection.query(
        'DELETE FROM peliculas WHERE id=?',
        [id],
        (err) => {

            if (err) {
                console.log(err);
                return;
            }

            res.redirect('/');

        }
    );

});



// INICIAR SERVIDOR

app.listen(port, () => {

    console.log(`Servidor web corriendo en http://localhost:${port}`);

});