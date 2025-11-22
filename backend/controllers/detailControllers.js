const Detail = require("../models/detailModels")

exports.getDetail = async (req, res) => {
    const { token } = req.query
    try{
        const result = await Detail.getDetailsFromToken(token)
        if(!result) return res.status(401).json({ error: "Invalid token" })
        res.json({ message: "Extraction successful", result})
    }
    catch(err){
        console.error(err)
        res.status(500).json({ error: "Extraction Failed" })
    }
}