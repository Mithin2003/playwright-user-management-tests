import { expect, Locator, Page } from '@playwright/test'
import { Dropdown } from "../enums/dropdown.enum";

/**
 * DropdownComponent class provides methods to interact with dropdown elements in Playwright tests.
 * This class encapsulates common dropdown operations and element locators.
 */
export class DropdownComponent {
  constructor(readonly page: Page) {}
  readonly getDropdown = (dropdownName: Dropdown): Locator => {
    return this.page.getByTestId(`dropdown-${dropdownName}`);
  }
  readonly getListBoxByRole = (): Locator => {
    return this.page.getByRole('listbox');
  };

/**
   * Gets a dropdown option element by its display value
   * @param dropdownValue - The display value of the dropdown option
   * @returns Locator for the dropdown option element
   */
   readonly getDropdownValue = (dropdownValue: string): Locator => {
    return this.page.getByRole('option', { name: dropdownValue, exact: true });
  };
  
}