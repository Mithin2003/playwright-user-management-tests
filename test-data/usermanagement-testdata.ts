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

export default class VizdomuserTestData{
  UserData({
    count,
    flagOverrides = {},
    overrides = [],
    exclusion = [],
  }: {
    count: Count;
    flagOverrides?: Partial<Flag>;
    overrides?: string[];
    exclusion?: string[];
  }): NewUserData[] {
    return this.generateUserData({
      count,
      flagOverrides,
      overrides,
      exclusion,
    });
  }

  generateUserData({
    count,
    flagOverrides = {},
  }: {
    count: Count;
    flagOverrides?: Partial<Flag>;
    overrides?: string[];
    exclusion?: string[];
  }): NewUserData[] {
    const basicDetails: BasicDetails = {
      emailAddress: faker.internet.email().toLowerCase(),
      firstName: faker.name.firstName(),
      lastName: faker.name.lastName(),
      employeeId: faker.random.alphaNumeric(4),
      userType: UserType.EMPLOYEE,
      phoneNumber: faker.phone.number(),
    };

    const organisationInfo: OrganisationDetails = {
      OrgRole: OrgRole.FINANCE,
      Bu: BU.NORTH,
      employeeBand: EmployeeBand.F1,
      department: Department.FINANCE,
      accessibleSbus: this.generateSBUDetails(flagOverrides.accessibleSbu ?? {}),
      defaultCountry: DefaultCountry.IN,
      accessToCountries: this.generateCountryDetails(
        flagOverrides.accessibleCountry ?? {},
      ),
    };

    const permissionInfo = this.generatePermissionDetails(
      flagOverrides.permissionFlg ?? {},
    );

    return [
      {
        userCount: count,
        basicInfo: basicDetails,
        organisationInfo,
        permissionInfo,
      },
    ];
  }


  // generatePermissionDetails 
  //    = (
  //   permissionflag: PermissionFlag,
  // ): PermissionDetails[] => {
  //   const permissionChecks = Object.entries(permissionflag)
  //     .filter(([, value]) => value)
  //     .map(([key]) => key);

  //   return [
  //     {
  //       permissionChecks,
  //     },
  //   ];
  // }
   generatePermissionDetails(
    permissionFlag: Partial<PermissionFlag> = {},
  ): PermissionDetails {
    return {
      permissionChecks: Object.entries(permissionFlag)
        .filter(([, value]) => value)
        .map(([key]) => key),
    };
  }
  //  generateSBUDetails 
  //    = (
  //   Sbu: AccessibleSbu //interface name,
  // ): AccessibleSbu[] => {
  //   const accessibleSbus = Object.entries(Sbu)
  //     .filter(([, value]) => value)
  //     .map(([key]) => key);

  //   return [
  //     {
  //       accessibleSbus,
  //     }
  //   ];
  // }

  // generateCountryDetails 
  //    = (
  //   country: AccessibleCountries //interface name,
  // ): AccessibleCountries[] => {
  //   const accessiblecountry = Object.entries(country)
  //     .filter(([, value]) => value)
  //     .map(([key]) => key);

  //   return [
      
  //       accessiblecountry,
    
  //   ];
  // }
    generateSBUDetails(sbu: Partial<AccessibleSbu> = {}): string[] {
    return Object.entries(sbu)
      .filter(([, value]) => value)
      .map(([key]) => key);
  }
 generateCountryDetails(
    country: Partial<AccessibleCountries> = {},
  ): string[] {
    return Object.entries(country)
      .filter(([, value]) => value)
      .map(([key]) => key);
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
  accessibleSbus : string[];
  defaultCountry : DefaultCountry;
  accessToCountries : string[];

}

export interface PermissionDetails{
  permissionChecks: string[],
}
export interface Flag{
  permissionFlg: PermissionFlag,
  accessibleSbu: AccessibleSbu,
  accessibleCountry: AccessibleCountries,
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
// sbu
export interface AccessibleSbu{
  West : boolean;
  North : boolean;
  South : boolean;
  Central : boolean;
  Enterprise : boolean;
  PanUS : boolean;
  USEastOnline : boolean;
  USEastOffline : boolean;
  USWest : boolean;
}
// country interface -- boolean
export interface AccessibleCountries{
  IN : boolean;
  US : boolean;
  CA : boolean;
  MX : boolean;
  AE : boolean;
  MY : boolean;
  PH : boolean;
  VN : boolean;
}