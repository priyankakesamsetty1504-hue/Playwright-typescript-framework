import { APIRequestContext } from "@playwright/test";
import apipathData from '../../data/api-data/api-path-data.json'
import CommonUtils from "../common-util";


export default class CommonApiUtils{

    private request : APIRequestContext;

    constructor(request : APIRequestContext)
        {
         this.request =request;
        }
        
    public async createToken()
    {   
        const CommonUtilsoj = new CommonUtils();
        const apiuserName=CommonUtilsoj.decryptData(process.env.API_USER_NAME!);
        const apipassword=CommonUtilsoj.decryptData(process.env.API_PASSWORD!);
        const createTokenResp=await this.request.post(apipathData.auth_path,
        {
        data:{
            "username" :  apiuserName,
            "password" : apipassword
        }
    })
    const createTokeJsonresp=await createTokenResp.json();
    return createTokeJsonresp.token
}

}