export function generate_otp()
{
    return {
        otp: Math.floor(Math.random() * 100000 + 10000),
        otpexpiry: new Date(Date.now() + (60 * 60 * 1000))
    }
};