import cryptoJs from 'crypto-js';
export default class CommonUtils{
    private secretKey: string;
    constructor() {
        //this.secretKey = process.env.SECRET_KEY ? process.env.SECRET_KEY : "";
        if(process.env.SECRET_KEY){
            this.secretKey = process.env.SECRET_KEY;
        } else {
            throw new Error ("please provide secret key"); console.warn("SECRET_KEY is not defined in environment variables. Using default empty string.");
        }
    }
    public encryptData(data: string){
        const encryptedData = cryptoJs.AES.encrypt(data, this.secretKey).toString();
        console.log("Encrypted Data:", encryptedData);
        return encryptedData;
    }
    /*Provides decryption of data encrypted using AES encryption. It takes the encrypted data as input and returns the original plaintext data. The decryption process uses the same secret key that was used for encryption to ensure that only authorized parties can access the original data.
    * */
    public decryptData(encryptedData: string){
        const decryptedData = cryptoJs.AES.decrypt(encryptedData, this.secretKey).toString(cryptoJs.enc.Utf8);
        console.log("Decrypted Data:", decryptedData);
        return decryptedData;
    }
}