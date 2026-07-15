import { expect, Locator, Page } from '@playwright/test'
import { TextField } from '../enums/text-field.enum';
// import {userTextfield} from '../enums/text-field.enum';

/**
 * TextFieldComponent class provides methods to interact with text field elements in Playwright tests.
 * This class encapsulates common text field operations and element locators.
 */
export class LabelComponent {
  constructor(readonly page: Page) {}
  readonly getLabel = (labelName: string    ): Locator => {
    return this.page.getByTestId(`label-${labelName}`);
  }
readonly getuserLabel = (labelName: string    ): Locator => {
    return this.page.getByTestId(`label-${labelName}`);
  }
 };