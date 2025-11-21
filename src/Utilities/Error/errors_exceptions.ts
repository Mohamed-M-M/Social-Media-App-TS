class AppError extends Error
{
    constructor(message: string, public statusCode: number, public errorDetails?: Record <string, string>[]) {
        super(message);
    };
};

export class NotFound extends AppError
{
    constructor(message: string, public errorDetails?: Record <string, string>[]) {
        super(message, 404, errorDetails);
    };
};

export class Conflict extends AppError
{
    constructor(message: string, public errorDetails?: Record <string, string>[]) {
        super(message, 409, errorDetails);
    };
};

export class BadRequest extends AppError
{
    constructor(message: string, public errorDetails?: Record <string, string>[]) {
        super(message, 400, errorDetails);
    };
};

export class NotAuthorized extends AppError
{
    constructor(message: string, public errorDetails?: Record <string, string>[]) {
        super(message, 401, errorDetails);
    };
};