"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const crypto_js_1 = __importDefault(require("crypto-js"));
class CommonUtils {
    constructor() {
        //this.secretKey = process.env.SECRET_KEY ? process.env.SECRET_KEY : "";
        if (process.env.SECRET_KEY) {
            this.secretKey = process.env.SECRET_KEY;
        }
        else {
            throw new Error("please provide secret key");
            console.warn("SECRET_KEY is not defined in environment variables. Using default empty string.");
        }
    }
    encryptData(data) {
        const encryptedData = crypto_js_1.default.AES.encrypt(data, this.secretKey).toString();
        console.log("Encrypted Data:", encryptedData);
        return encryptedData;
    }
    /*Provides decryption of data encrypted using AES encryption. It takes the encrypted data as input and returns the original plaintext data. The decryption process uses the same secret key that was used for encryption to ensure that only authorized parties can access the original data.
    * */
    decryptData(encryptedData) {
        const decryptedData = crypto_js_1.default.AES.decrypt(encryptedData, this.secretKey).toString(crypto_js_1.default.enc.Utf8);
        console.log("Decrypted Data:", decryptedData);
        return decryptedData;
    }
}
exports.default = CommonUtils;
