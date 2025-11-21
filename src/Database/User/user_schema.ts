import { Schema } from "mongoose";
import { ROLE, USER_AGENT } from "../../Utilities/index.js";
import type { UserDocument } from "../../Utilities/index.js";
import type { IUser } from "../../Utilities/index.js";
import { sendMail } from "../../Utilities/index.js";


export const userSchema = new Schema<IUser> ({
    firstName: {
        type: String,
        minLength: 3,
        maxLength: 20,
        required: true
    },
    lastName: {
        type: String,
        minLength: 3,
        maxLength: 20,
        required: true
    },
    email: {
        type: String,
        lowercase: true,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        minLength: 5,
        maxLength: 1000,
        required: true,
        sparse: true
    },
    phoneNumber: {
        type: String,
        minLength: 11,
        maxLength: 15,
        unique: true,
        sparse: true
    },
    dateOfBirth: {
        type: Date,
        required: true
    },
    role: {
        type: String,
        enum: ROLE,
        default: ROLE.user,
        required: true,
    },
    userAgent: {
        type: String,
        enum: USER_AGENT,
        default: USER_AGENT.local,
        required: true,
    },
    profilePic: {
        secure_url: String, 
        public_id: String
    },
    isVerified:{
        type: Boolean,
        default: false
    },
    otp: {
        type: Number,
    },
    otpExpiry: {
        type: Date,
    },
    lastActive: {
        type: Date,
    },
    logoutDate: {
        type: Date,
    },
    deletedAt: {
        type: Date,
    },
    refreshToken: {
        type: String,
    },
}, {timestamps: true, toJSON: {virtuals: true}, toObject: {virtuals: true}});

userSchema.virtual("fullName").get(function () {
    return this.firstName + " " + this.lastName;
}).set(function (fullName: string){
    const arr = fullName.split(" ");
    this.firstName = arr[0] as string;
    this.lastName = arr[1] as string;
});

// userSchema.pre("save", async function (next) {
//     if(this.isNew == true)
//     {
//         await sendMail({
//             to: this.email,
//             subject: "Verify Email",
//             text: `Your OTP is ${this.otp}`
//         });
//     }
//     next();
// });