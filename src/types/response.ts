export interface IApiResponse<T> {
    data: T | null;
    error: any | null;
    loading: boolean;
}


export interface ILoginResult {
    result: boolean
}

export interface IRegistrationResult {
    success?: boolean;
    error?: string;
}