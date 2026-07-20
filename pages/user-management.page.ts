import {  Page } from "@playwright/test";
import { BasePage } from "../base/base.page";
// import { Dropdown } from "../enums/dropdown.enum";
import { TextField} from "../enums/text-field.enum";
import { TextFieldData} from "../enums/text-field.enum";
// import {
//   UserType,
//   OrgRole,
//   BU,
//   EmployeeBand,
//   Department,
//   Accessible_SBUs,
//   DefaultCountry,
//   AccessToCountries,
//  } from "../enums/user-creation.enum";
import { UserButtons } from "../enums/button.enum";
import vizdomuserTestData, { BasicDetails, NewUserData, OrganisationDetails } from "../test-data/usermanagement-testdata";
import { UserCreation, UserType } from "../enums/user-creation.enum";
export class UserManagementPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }
 async handleUserCreationFlow(data: NewUserData): Promise<void> {
  // navigate to menu bar and click on admin dropdown
  // click on user managemnt
  // click on add user
  await this.clickAddNewUser();
  // fill basic info
  await this.basicinformation(data.basicInfo)
  // fill org details
  // permissiom chhecks
  // click on save
  //verify method
 }

  async clickAddNewUser(): Promise<void> {
    await this.button.getButton(UserButtons.ADD_NEW_USER).click();
 }

 async basicinformation(basicInfo: BasicDetails
    ): Promise<void> {
   await this.field.getTextField(TextField.EMAIL_ADDRESS).fill(basicInfo.emailAddress);  
   await this.field.getTextField(TextField.FIRST_NAME).fill(firstname);
   await this.field.getTextField(TextField.LAST_NAME).fill(lastname);
   await this.field.getTextField(TextField.EMPLOYEE_ID).fill(employeeID);
   await this.field.getTextField(TextField.PHONE_NUMBER).fill(phone);
   await (this.field.getDropdown(UserCreation.UserType.EMPLOYEE) as any).selectOption(usertype);
  }

async fillOrganisationDetails(
    organisationInfo: OrganisationDetails,
  ): Promise<void> {
    await (this.field.getDropdown(UserCreation.OrgRole) as any).selectOption(organisationInfo.OrgRole);
    await(this.field.getDropdown(UserCreation.BU.CENTRAL)as any).
}
}