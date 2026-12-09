import { Country } from "../interfaces/country/country";
import { countryBD } from "../interfaces/country/countryBD";
import { errorService } from "../interfaces/error/errorSrvice";
import { isValidCountry } from "../validators/country.validator";
import { successService } from "../interfaces/error/success.Service";
import { ConnectionPool, IResult } from "mssql";
import { getConnection } from "../config/database";
import sql from "mssql"
import { createSuccessService } from "../interfaces/error/CreateSuccess.Service";

export async function getAllCountryes(): Promise<countryBD[]> {
    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    const queryText: string = `SELECT * FROM Country`;

    const result: IResult<countryBD> = await request.query(queryText);
    return result.recordset;
}

export async function createCountrye(country: Country): Promise<createSuccessService | errorService> {
    if (!isValidCountry(country)) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    const pool: ConnectionPool = await getConnection();
    const request: sql.Request = pool.request();
    request.input("name", sql.NVarChar, country.name.trim().replace(/\s+/g, " "));
    const queryText = `INSERT INTO Country(name)
            VALUES(@name)`;


    const result: IResult<countryBD> = await request.query(queryText);
    return { success: true, code: 201, data: result.rowsAffected[0] };


}

export function updateCountry(country: Country, idCountry: string): updateService<countryBD> | errorService {
    const index: number = countryes.findIndex((country: countryBD) => country.id === idCountry);

    if (index === -1) {
        return { success: false, code: 404, message: "Country not found" };
    }

    if (!isValidCountry(country)) {
        return { success: false, code: 400, message: "Invalid data" };
    }

    const updatedCountry: countryBD = {
        id: idCountry,
        name: country.name.trim().replace(/\s+/g, " "),
    };

    return { success: true, code: 200, index: index, data: updatedCountry }

}