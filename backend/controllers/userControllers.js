const Users = require("../models/userModels")

exports.loginUser = async (req, res) => {
    const { email, password } = req.query
    try{
        const user = await Users.loginAccount(email, password)
        if(!user) return res.status(401).json({ error: "Invalid credentials" })
        res.json({ message: "Login successful", user })
    }
    catch(err){
        console.error(err)
        res.status(500).json({ error: "Login failed" })
    }
}

exports.createUser = async (req, res) => {
    const {full_name, citizen_id, birth_date, home_address, phone_number, email, password} = req.body
    try{
        const val_ident = await Users.validateIdentity(full_name, citizen_id, birth_date, home_address, phone_number)

        if (val_ident.length === 0) {
            return res.status(401).json({ error: "No identity found" })
        }

        const newUser = await Users.create({ email, password, full_name })
        res.status(201).json(newUser)
    }   
    catch(err){
        console.error(err)
        res.status(500).json({ error: "Failed to create user" })
    }
}