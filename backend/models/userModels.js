const sql = require("../db")
const { pool } = require('../db')

const jwt = require("jsonwebtoken")

exports.loginAccount = async (email, password) => {
    const query = `
        SELECT email, password, full_name FROM users
        WHERE email = '${email}' AND password = '${password}'
    `
    try {
        const result = await pool.query(query)

        if (result.rows.length === 0) {
            return null
        }

        const { full_name } = result.rows[0]

        const header = Buffer.from(JSON.stringify({
            alg: "none",
            typ: "JWT"
        })).toString("base64url")

        const payload = Buffer.from(JSON.stringify({
            email,
            password,
            full_name
        })).toString("base64url")

        const token = `${header}.${payload}.`

        return {
            email,
            password,
            full_name,
            token
        }
    }
    catch (err) {
        console.error("Query execution failed:", err.message)
        throw err
    }
}


exports.validateIdentity = async (full_name, citizen_id, birth_date, home_address, phone_number) => {
    const query = `
        SELECT * FROM user_details WHERE
        citizen_id = '${citizen_id}' AND 
        full_name = '${full_name}' AND 
        birth_date = '${birth_date}' AND 
        home_address = '${home_address}' AND 
        phone_number = '${phone_number}'
    `
    try {
        const result = await pool.query(query)
        return result.rows
    }
    catch (err) {
        console.error("Query execution failed:", err.message)
        throw err
    }
}

exports.create = async ({ email, password, full_name }) => {
    const query = `
        INSERT INTO users (full_name, email, password)
        VALUES ('${full_name}', '${email}', '${password}')
        RETURNING id, full_name, email, password;
    `
    const result = await pool.query(query)
    return result.rows[0]
}