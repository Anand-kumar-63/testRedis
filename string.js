import client from "./index.js";
async function init(){
    // to set the keys
    await client.set("msg:6","hey from nodejs");
    const res = await client.get("msg:6");
    console.log(res);
    

    const res2 = await client.sAdd('bikes:racing:france', 'bike:1')
    console.log(res2)  // >>> 0
    const res3 = await client.sAdd('bikes:racing:france', ['bike:2', 'bike:3'])
    console.log(res3)  // >>> 2




//     await client.expire("msg:6");
//     // to get the keys
//     const res = await client.get("msg:6");
//     // to get multiple values at a time
//     const res1 = await client.mget("user:1","user:2" ,"user:3");
//     console.log(res1);
//     console.log(res);
 }
init();
// async function jsoninit() {
//  const res2 = await client.sAdd('bikes:racing:france', 'bike:1')
//  console.log(res2)  // >>> 0
//  const res3 = await client.sAdd('bikes:racing:france', ['bike:2', 'bike:3'])
//  console.log(res3)  // >>> 2
//  const res4 = await client.sAdd('bikes:racing:usa', ['bike:1', 'bike:4'])
//  console.log(res4)  // >>> 2    
// }
// jsoninit();