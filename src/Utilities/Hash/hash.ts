import bcrypt from "bcrypt";

export function hash(password: string)
{
    const hash_password = bcrypt.hashSync(password, 5);
    return hash_password;
};

export function compare_password(password: string, hashedPAssword: string)
{
    return bcrypt.compare(password, hashedPAssword);
};