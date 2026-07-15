import {  Page } from "@playwright/test";
import { BasePage } from "../base/base.page";
import { Dropdown } from "../enums/dropdown.enum";
import { TextField} from "../enums/text-field.enum";
import { TextFieldData} from "../enums/text-field.enum";
import {
  UserType,
  OrgRole,
  BU,
  EmployeeBand,
  Department,
  Accessible_SBUs,
  DefaultCountry,
  AccessToCountries,
 } from "../enums/user-creation.enum";
import { UserButtons } from "../enums/button.enum";
import vizdomuserTestData from "../test-data/usermanagement-testdata";
export class UserManagementPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async clickAddNewUser(): Promise<void> {
    await this.button.getButton(UserButtons.ADD_NEW_USER).click();
 }

 async basicinformation(firstname: string,
  lastname: string,
     email: string,
     phone: string, 
     employeeID: string,
    ): Promise<void> {
   await this.field.getTextField(TextField.EMAIL_ADDRESS).fill(email);  
   await this.field.getTextField(TextField.FIRST_NAME).fill(firstname);
   await this.field.getTextField(TextField.LAST_NAME).fill(lastname);
   await this.field.getTextField(TextField.EMPLOYEE_ID).fill(employeeID);
   await this.field.getTextField(TextField.PHONE_NUMBER).fill(phone);
  }

async orgdetails(
  orgrole : Dropdown,
  bu : Dropdown,
  employeeband : Dropdown,
  department : Dropdown,
  accessiblesbu : Dropdown,
  defaultcountry : Dropdown,
  accesstocountries : Dropdown,): Promise<void>{
    await this.field.getTextField()
  }
}