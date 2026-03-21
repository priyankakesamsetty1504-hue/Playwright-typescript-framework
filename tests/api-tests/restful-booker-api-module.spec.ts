import {expect, test} from '../../fixtures/hooks-fixtures';
import apiPathData from '../../data/api-data/api-path-data.json';
import restfulapiPathData from '../../data/api-data/restful-booker-api-module-data.json';
import { takeCoverage } from 'node:v8';
import CommonApiUtils from '../../utils/ai/commonAPIUtils';
// 
// test("API testing", async ({request})=>{
//     const bookingids=await request.get('booking');
//     console.log("Booking IDs:", await bookingids.json());
// })
// test("API Test 2", async ({request})=>{
//     const bookingDetails=await request.get('booking/1');
//     console.log("Booking Details:", await bookingDetails.json());
// })

test("[Restful-Booker> Booking] Verify that the user is able to fetch the booking details using GET API and receive valid response",
    {
    tag : ['@API','@UAT'],
    annotation:[
        {type:"test case link", description:"https://testlink.com/123456"},
    ],
 }, async ({request})=>{
    const bookingIdsResp=await request.get(apiPathData["booking-path"]);
    console.log("Booking IDs Response:", await bookingIdsResp.json());
    console.log("Status Code:", bookingIdsResp.status());
    expect(bookingIdsResp.status()).toBe(200);
    expect(bookingIdsResp.statusText()).toBe("OK");
    expect(bookingIdsResp.headers()['content-type']).toBe(restfulapiPathData.content_type);

})
test("[Restful-Booker> Booking] Verify that the user is able to fetch the booking details for a booking ID using GET API and receives valid response",
    {
    tag : ['@API','@UAT'],
    annotation:[
        {type:"test case link", description:"https://testlink.com/123456"},
    ],  
    }, async ({request})=>{
    const bookingDetailsResp=await request.get(`${apiPathData["booking-path"]}/${restfulapiPathData["booking-id"]}`);
    const responseBody=await bookingDetailsResp.json();
    console.log("Booking Details Response:", await bookingDetailsResp.json());
    console.log("Status Code:", bookingDetailsResp.status());
    expect(bookingDetailsResp.status()).toBe(200);
    expect(bookingDetailsResp.statusText()).toBe("OK");
    expect(bookingDetailsResp.headers()['content-type']).toBe(restfulapiPathData.content_type);
    expect(responseBody).toHaveProperty('firstname', restfulapiPathData.firstname);
})
test("[Restful-Booker> Booking] Verify that the user is able to create a new booking using Post API And receive valid response",
    {
    tag : ['@API','@UAT'],
    annotation:[
        {type:"test case link", description:"https://testlink.com/123456"},
    ],
 }, async ({request})=>{
    const createBookingResp=await request.post(apiPathData["booking-path"], {
        data: restfulapiPathData.create_booking_payload        
    });

    const responseBody=await createBookingResp.json();
    console.log("New Booking Response:", await createBookingResp.json());
    console.log("Status Code:", createBookingResp.status());
    expect(createBookingResp.status()).toBe(200);
    expect(createBookingResp.statusText()).toBe("OK");
    expect(createBookingResp.headers()['content-type']).toBe(restfulapiPathData.content_type);
    expect(responseBody.booking).toMatchObject(restfulapiPathData.create_booking_payload);
})
test("[Restful-Booker> Booking] Verify that the user is able to update the booking details for a booking ID using PUT API and receives valid response",
    {
    tag : ['@API','@UAT'],
    annotation:[
        {type:"test case link", description:"https://testlink.com/123456"},
    ],
    }, async ({request,commonAPIUtils})=>{
    const updateBookingResp=await request.put(`${apiPathData["booking-path"]}/${restfulapiPathData["booking-id2"]}`, {
       data : restfulapiPathData.update_booking_payload,
    });
    const updateresponsebody=await updateBookingResp.json();
    console.log("Update Booking Response:", updateresponsebody);
    console.log("Status Code:", updateBookingResp.status());    
    expect(updateBookingResp.status()).toBe(200);
    expect(updateBookingResp.statusText()).toBe("OK");
    expect(updateresponsebody).toMatchObject(restfulapiPathData.update_booking_payload);
    })
test("[Restful-Booker> Booking] Verify that the user is able to update the booking details for a booking ID using PUT API and receives valid response-2",
    {
    tag : ['@API','@UAT'],
    annotation:[
        {type:"test case link", description:"https://testlink.com/123456"},
    ],
    }, async ({request,commonAPIUtils})=>{
        const tokenvalue = await commonAPIUtils.createToken();
    const updateBookingResp=await request.put(`${apiPathData["booking-path"]}/${restfulapiPathData["booking-id2"]}`, {
        headers:{
            Cookie:`token=${tokenvalue}`
        },
       data : restfulapiPathData.update_booking_payload,
    });
    const updateresponsebody=await updateBookingResp.json();
    console.log("Update Booking Response:", updateresponsebody);
    console.log("Status Code:", updateBookingResp.status());    
    expect(updateBookingResp.status()).toBe(200);
    expect(updateBookingResp.statusText()).toBe("OK");
    expect(updateresponsebody).toMatchObject(restfulapiPathData.update_booking_payload);
    })

    test("[Restful-Booker> Booking] Verify that the user is able to update-patch the booking details for a booking ID using PUT API and receives valid response-2",
    {
    tag : ['@API','@UAT'],
    annotation:[
        {
            type:"test case link", 
        description:"https://testlink.com/123456"},
        ]
    },
    async ({request,commonAPIUtils})=>{
        const tokenvalue = await commonAPIUtils.createToken();
        const partialUpdateBookingResp= await request.patch(`${apiPathData["booking-path"]}/${restfulapiPathData["booking-id2"]}`,{
            headers:{
                Cookie :`token=${tokenvalue}`
            },
        data : restfulapiPathData.update_partial_booking,
        })
        const partialupdateRespjson= await partialUpdateBookingResp.json();
        expect(partialUpdateBookingResp.status()).toBe(200);
    

    })