const { pool } = require('../db')

exports.getDetailsFromToken = async (token) => {
    try {
        const [headerB64, payloadB64] = token.split(".")

        const payloadJson = Buffer.from(payloadB64, "base64url").toString()
        const { full_name } = JSON.parse(payloadJson)

        const query = `
            SELECT *
            FROM user_details
            WHERE full_name = '${full_name}'
        `

        const result = await pool.query(query)

        if (result.rows.length === 0) {
            return null
        }

        return result.rows[0]

    } catch (err) {
        console.error("Failed to decode token or query:", err.message)
        throw err
    }
}