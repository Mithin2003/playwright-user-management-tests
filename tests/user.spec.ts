import { test } from './../base/base.test'

test('', async ({usertestData})=>{
    const users = usertestData.UserData({
  count: { userCount: 1 },
  flagOverrides: {
   permissionFlg : { admin: true, finance: true, basic: true, productManagement: true,vendorManagement: true, projectManagement: true, operations: false, sales: true, insights: false, others: false },
    accessibleSbu: { North: true, West: true ,South : true,Central:true , Enterprise:false, PanUS: true, USEastOffline:true, USEastOnline: true, USWest: true },
    accessibleCountry: { IN: true, US: true, MX:true,AE: false,CA: true,PH:true , MY : true, VN: true },
  },
});
console.info('TESTDATA:',JSON.stringify (users,null,2));
})