 import { faker } from "@faker-js/faker";
 import { Accessible_SBUs, AccessToCountries, BU, DefaultCountry, Department, EmployeeBand, OrgRole, UserType } from "../enums/user-creation.enum";
// import { DropdownOptions } from "../enums/proj-creation.enum";
// import { LOCATIONS } from "./location-testdata";
// import { userManagementTextField } from "../enums/usermanagemenst-textfield.enum";
// export const USER_MANAGEMENT_DATA = {
//   email: faker.internet.email(),
//   firstName: faker.name.firstName(),
//   lastName: faker.name.lastName(),
//   employeeId: faker.datatype.uuid(),
//   phoneNumber: faker.phone.number("+91##########"),
// };

export default class vizdomuserTestData{
  UserData(
    {
      count,
      flagOverrides,
      overrides,
      exclusion,
    }: {
      count: Count;
      flagOverrides: Partial<PermissionFlag>;
      overrides?: string[];
      exclusion?: string[];
    }
  ): NewUserData[] {
    return this.generateUserData({
      count,      
      flagoverrides: flagOverrides,
      overrides,
      exclusion,
    });
  }
  generateUserData({
    count,
    flagoverrides = {},
    exclusion = [],
    overrides = [],
    
  }:{
    count : Count;
    flagoverrides : Partial<PermissionFlag>;
    overrides?: string[];
    exclusion ?: string[];

  }): NewUserData[]{
    const basicDetails: BasicDetails = 
    {
      emailAddress : faker.internet.email().toLowerCase(),
      firstName : faker.name.firstName(),
      lastName : faker.name.lastName(),
      employeeId : faker.random.alphaNumeric(4),
      userType : UserType.EMPLOYEE,
      phoneNumber : faker.phone.number(),
    }

    const organisationInfo :OrganisationDetails = 
    {
     OrgRole : OrgRole.FINANCE,
     Bu : BU.NORTH,
     employeeBand : EmployeeBand.F1,
     department : Department.FINANCE,
     accessibleSbus : Accessible_SBUs.CENTRAL,
     defaultCountry : DefaultCountry.IN,
     accessToCountries : AccessToCountries.US,
    }

    const permissionInfo : PermissionDetails =
    {
      permissionChecks : [],
    }

    return [
      {
        userCount: count,
        basicInfo: basicDetails,
        organisationInfo,
        permissionInfo,
      },
    ];
  }
  generatePermissionDetails 
     = (
    permissionflag: PermissionFlag,
  ): PermissionDetails[] => {
    const permissionChecks = Object.entries(permissionflag)
      .filter(([, value]) => value)
      .map(([key]) => key);

    return [
      {
        permissionChecks,
      },
    ];
  }
}



export interface NewUserData{
  userCount : Count;
  basicInfo : BasicDetails;
  organisationInfo : OrganisationDetails;
  permissionInfo : PermissionDetails;
}

export interface Count{
  userCount : number;
}

export interface BasicDetails{
emailAddress: string;
firstName: string;
lastName?: string;
userType: UserType;
employeeId?: string;
phoneNumber?: string;
}

export interface OrganisationDetails{
  OrgRole :  OrgRole;
  Bu : BU;
  employeeBand : EmployeeBand;
  department : Department;
  accessibleSbus : Accessible_SBUs;
  defaultCountry : DefaultCountry;
  accessToCountries : AccessToCountries;

}

export interface PermissionDetails{
  permissionChecks: string[],
}

export interface PermissionFlag{
 basic: boolean;
 admin: boolean;
 productManagement:boolean;
 vendorManagement: boolean;
 projectManagement: boolean;
 operations: boolean;
 finance: boolean;
 sales:boolean;
 insights:boolean;
 others:boolean;
}
