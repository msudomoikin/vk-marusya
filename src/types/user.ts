import type { IMovie } from "./movie";

export interface IUser {
    "favorites": string[],
    "surname": string;
    "name": string;
    "email": string;
}