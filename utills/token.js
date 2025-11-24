import jwt from 'jsonwebtoken';

// this is to generate token for uders that logged in

export const generateToken = (userId) => {
    return jwt.sign({ id: userId}, process.env.JWT_SECRET, {
        expiresIn: "3h",
    });
};        

// verify tje token of the logged in user
export const verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
};

