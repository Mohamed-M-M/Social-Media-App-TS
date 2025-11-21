
export interface UpdatePassword_DTO
{
    email: string;
    oldPassword: string;
    password: string;
    confirmPassword: string;
};


export interface UpdateEmail_DTO
{
    oldEmail: string;
    newEmail: string;
};

export interface UpdateInfo_DTO
{
    email: string,
    firstName?: string,
    lastName?: string,
    dateOfBirth?: Date,
    phoneNumber?: string
};