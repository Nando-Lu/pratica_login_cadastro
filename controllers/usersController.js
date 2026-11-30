import pool from '../database/connection.js'
import bcrypt from 'bcrypt'


async function createUser(req, res) {
    try {
        const senha = req.body['password-register']
        const saltRounds = 10
        const senhaHash = await bcrypt.hash(senha, saltRounds)

        const sql = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)'
        const valores = [req.body['name-register'], req.body['email-register'], senhaHash]
        const resultado = await pool.execute(sql, valores)
        console.log(resultado)
        res.redirect('/login')
    } catch(err) {
        console.log(err)
        res.status(500).send('Erro ao cadastrar usuário')
    }
}

async function getUser(req, res) {
    try {
        const {'login-email': userEmail, 'login-password':userPassword} = req.body;
        const sql = `SELECT * 
                    FROM users 
                    WHERE email = ? `

        const values = [userEmail]
        const [rows] = await pool.execute(sql, values)
        if (rows.length === 0) {
            return res.status(404).send('Usuário não encontrado')
        }

        const senhaCorreta = await bcrypt.compare(userPassword, rows[0].password)
        if (!senhaCorreta) {
            return res.status(401).send('Senha incorreta')
        }

        req.session.userID = rows[0]['id']
        res.redirect('/users/profile')

    } catch(err) {
        console.log('Login-erro: ' + err)
        res.status(401).send('Deu erro!')
    }

}

async function showProfile(req, res) {
    try {
        const userID = req.session.userID
        if (!userID) {
            return res.redirect('/login')
        }
        const sql = `SELECT name
                    FROM users
                    WHERE id = ?`
        const valor = [userID]
        const [rows] = await pool.execute(sql, valor)
        res.render('perfil', {nome: rows[0].name})
    } catch(err) {
        console.log( 'Profile-erro:', err)
        res.status(401).send('Deu ruim!')
    }
}


export default {createUser, getUser, showProfile}

