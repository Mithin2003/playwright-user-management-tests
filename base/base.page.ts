// import { expect, Page,  } from 'playwright/test';

import { expect, Page } from "@playwright/test";
import { ButtonComponent } from "../components/button.component";
import { DropdownComponent } from "../components/dropdown.component";
import { LabelComponent } from "../components/label.component";
import { TextFieldComponent } from "../components/text-field.component";
import { Dropdown } from "../enums/dropdown.enum";
import { TextField } from "../enums/text-field.enum";
export interface Comments {
  commentText: string;
  replies: Replies[];
}
export interface Replies {
  replyText: string;
}
interface ApiHeaders {
  'Content-Type': string;
  Authorization: string;
}

export interface ApprovalDetails {
  approvedOn?: string;
  approvedBy: string;
  approvalNotes: string;
}

/** Base page. */
export class BasePage {
  /** Button component instance for handling button interactions */
  readonly button: ButtonComponent;
  /** Label component instance for handling label interactions */
  readonly label: LabelComponent;
  // /** Text field component instance for handling input field interactions */
  readonly field: TextFieldComponent;
  /** Dropdown component instance for handling dropdown interactions */
  readonly dropdown: DropdownComponent;


  /**
   * Base page.
   * @param page - Type: import("/home/cawq/Desktop/vizdom.test.suite/node_modules/playwright-core/types/types").Page.
   */
  constructor(readonly page: Page) {
    this.button = new ButtonComponent(page);
    this.label = new LabelComponent(page);
    this.field = new TextFieldComponent(page);
    this.dropdown = new DropdownComponent(page);
  }
    /**
   * Select dropdown value.
   * @param dropdownName - Type: import("/home/cawq/Desktop/vizdom.test.suite/shared/enums/component-enum/dropdown.enum").Dropdown.
   * @param dropdownValue - Type: string.
   * @returns Promise<void> - TODO: Describe the return value.
   */
  async selectDropdownValue(
    dropdownName: Dropdown,
    dropdownValue: string,
  ): Promise<void> {
    await this.dropdown.getDropdown(dropdownName).click();
    await expect(this.dropdown.getListBoxByRole()).toBeVisible();
    await expect(this.dropdown.getDropdownValue(dropdownValue)).toBeAttached();
    await this.dropdown
      .getDropdownValue(dropdownValue)
      .scrollIntoViewIfNeeded();
    await this.dropdown.getDropdownValue(dropdownValue).click();
  }
}