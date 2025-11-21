export interface IError
{
    statusCode: number,
    errorDetails?: Record<string, string>[]
};