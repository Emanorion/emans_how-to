import { pool } from "../config/db";

export const findUserByEmail = async (email) => {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?',[email]);
    return rows[0];
}

/* query function format:
1. name and export
2. pass values in the async(vales) parameter for specificity
3. you destructure the array that is going to be returned to avoid the metadata
4. then we execute query and have a prepared statemnt that will subsitute into the neccesarry spaces
5. use a return statement to end function run and return result (you can manipulate the result for neccesarry return)
*/ 
export const createUser = async (full_name,email,password_hash) => {
    const [result] = await pool.query('INSERT INTO users (fulll_name,email,password_hash) VALUES (?,?,?,?)',
        [full_name,email,password_hash]); // This is what we call a pepared statment , and values are taken from the parameters
    return result.insertId; // InsertId allows me to access the, newly created id, therefere avoidding multiple querirs and improving performane. Main feature being avoiding replication windows
}


