const JWT =require("jsonwebtoken");
require('dotenv').config();

const secret =process.env.SECRET;


function createTokenForUser(name,email){
    const payload={
        name:name,
        email:email,
    };
    const token=JWT.sign(payload,secret);
    return token;
}

function validateToken(token){
    const payload=JWT.verify(token,secret);
    return payload;
}

module.exports={
    createTokenForUser,
    validateToken,
}