import { countryBD } from "../interfaces/country/countryBD";
import { errorService } from "../interfaces/error/errorSrvice";
import { createCountrye, getAllCountryes, updateCountry } from "../Services/country.Service";
import { successService } from "../interfaces/error/success.Service";
import { updateService } from "../interfaces/error/update.Service";
import { Response, Request } from "express";

export async function getAllCountryesController(_req: Request, res: Response): Promise<Response> {
    const countries: countryBD[] = await getAllCountryes();
    return res.status(200).json(countries);
}


export function getPostUserController(req: Request, res: Response): Response {
    const result: successService<countryBD> | errorService = createCountrye(req.body);

    if (!result.success) {
        const errorResult = result as errorService;
        return res.status(result.code).json({ message: errorResult.message })
    }


    return res.status(result.code).json(result);
}

export function getPutUserController(req: Request, res: Response): Response {
    const result: updateService<countryBD> | errorService = updateCountry(req.body, req.params.id as string);

    if (!result.success) {
        const errorResult = result as errorService;
        return res.status(result.code).json({ message: errorResult.message })
    }

    const index: number = (result as updateService<countryBD>).index;
    return res.status(result.code).json(result);
}
