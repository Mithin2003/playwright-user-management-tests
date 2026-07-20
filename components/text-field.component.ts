import { expect, Locator, Page } from '@playwright/test';
import { TextField } from '../enums/text-field.enum';
// import {userTextfield} from '../enums/text-field.enum';
/**
 * TextFieldComponent class provides methods to interact with text field elements in Playwright tests.
 * This class encapsulates common text field operations and element locators.
 */
export class TextFieldComponent {
  getDropdown(BU: any) {
    throw new Error("Method not implemented.");
  }
  constructor(readonly page: Page) {}
  readonly getTextField = (textFieldName: TextField): Locator => {
    return this.page.getByTestId(`text-field-${textFieldName}`);
  }

  //  readonly getTextArea = (textAreaName: textArea): Locator => {
  //   return this.page.getByTestId(`text-area-${textAreaName}`);
  // }

  //  readonly getuserTextfield = (textFieldName: userTextfield): Locator => {
  //   return this.page.getByTestId(`text-field-${textFieldName}`);
  // }

 };
