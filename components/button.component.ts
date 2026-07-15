import { expect, Locator, Page } from '@playwright/test'
import{Buttons , UserButtons} from '../enums/button.enum';
/**
 * ButtonComponent class provides methods to interact with button elements in Playwright tests.
 * This class encapsulates common button operations and element locators.
 */
export class ButtonComponent {
  constructor(readonly page: Page) {}
  readonly getButton = (buttonName: Buttons | UserButtons): Locator => {
    return this.page.getByTestId(`button-${buttonName}`);
  }

 };