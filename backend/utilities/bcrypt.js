import bcrypt from "bcrypt";

export const hashPasswordFunction = async (password) => {
    return await bcrypt.hash(password, 10);
};

export const comparePasswordFunction = async (plainPassword, hashedPassword) => {
    return await bcrypt.compare(plainPassword, hashedPassword);
};
