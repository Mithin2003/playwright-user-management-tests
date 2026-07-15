import { expect, Page } from "@playwright/test";
import { BasePage } from "../base/base.page";
import { Dropdown } from "../enums/dropdown.enum";
import { TextField } from "../enums/text-field.enum";

export class ProjectCreationPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async enterAccountName(accountName: string) {
    await this.field.getTextField(TextField.ACCOUNT_NAME).fill(accountName);
  }

  async enterClientDetails(
    email: string,
    firstName: string,
    lastName: string,
    designation: string,
    phoneNumber: string,
    typeOfIndustry: string,
    leadSource: string,
    clientType: string,
    clientClass: string
  ) {
    await this.selectDropdownValue(Dropdown.TYPE_OF_INDUSTRY, typeOfIndustry);
    await this.selectDropdownValue(Dropdown.LEAD_SOURCE, leadSource);
    await this.selectDropdownValue(Dropdown.CLIENT_TYPE, clientType);
    await this.selectDropdownValue(Dropdown.CLIENT_CLASS, clientClass);

    await this.field.getTextField(TextField.POC_EMAIL_ID).fill(email);
    await this.field.getTextField(TextField.POC_FIRST_NAME).fill(firstName);
    await this.field.getTextField(TextField.POC_LAST_NAME).fill(lastName);
    await this.field.getTextField(TextField.POC_DESIGNATION).fill(designation);
    await this.field.getTextField(TextField.POC_PHONE_NUMBER).fill(phoneNumber);

    await this.page.getByTestId("button-addAccount").click();
  }

  async selectProjectType(constructionType: string, siteType: string) {
    await this.selectDropdownValue(Dropdown.CONSTRUCTION_TYPE, constructionType);
    await this.selectDropdownValue(Dropdown.SITE_TYPE, siteType);

    await this.page.getByTestId("button-next").click();
  }

  async enterLocation(location: string) {
    await expect(this.page.getByTestId("text-field-location")).toBeVisible();

   await this.page.getByTestId("text-field-location").fill(location);

await this.page.waitForTimeout(2000);

await this.page.keyboard.press("ArrowDown");
await this.page.keyboard.press("Enter");

await this.page.waitForTimeout(2000);

await this.page.getByTestId("button-next").click();
  }

  async enterContactPerson(
    email: string,
    firstName: string,
    lastName: string,
    designation: string,
    phoneNumber: string
  ) {
    await expect(this.page.getByTestId("button-addMore")).toBeVisible();

    await this.page.getByTestId("text-field-emailID-0").fill(email);
    await this.page.getByTestId("text-field-firstName-0").fill(firstName);
    await this.page.getByTestId("text-field-lastName-0").fill(lastName);
    await this.page.getByTestId("text-field-designation-0").fill(designation);
    await this.page.getByTestId("text-field-phoneNumber-0").fill(phoneNumber);

    await this.page.getByTestId("button-next").click();
  }

  async enterFloorDetails(floorName: string, carpetArea: string) {
    await expect(this.page.getByTestId("label-totalCarpetArea")).toBeVisible();

    await this.page.getByTestId("text-field-floorName-0").fill(floorName);
    await this.page.getByTestId("text-field-carpetArea-0").fill(carpetArea);
  }

  async createProject() {
    await expect(this.page.getByTestId("button-createProject")).toBeVisible();
    await this.page.getByTestId("button-createProject").click();
  }

  async verifyProjectCreatedSuccessfully() {
  await expect(
    this.page.locator('//*[text()="Project Created Successfully"]')
  ).toBeVisible();

  await expect(this.page.getByTestId("button-viewProject")).toBeVisible();
  await this.page.getByTestId("button-viewProject").click();

  await expect(this.page.getByTestId("button-editDetails")).toBeVisible();
} 

async openEditDetails() {
  await expect(this.page.getByTestId("button-editDetails")).toBeVisible();
  await this.page.getByTestId("button-editDetails").click();
}

async updateLocation(location: string) {
  await expect(this.page.getByTestId("text-field-location")).toBeVisible();

  await this.page.getByTestId("text-field-location").fill(location);

  await this.page.waitForTimeout(2000);

  await this.page.keyboard.press("ArrowDown");
  await this.page.keyboard.press("Enter");
}

async saveUpdatedDetails() {
  await expect(this.page.getByTestId("button-saveChanges")).toBeVisible();
  await this.page.getByTestId("button-saveChanges").click();
}

async verifyUpdatedLocation(location: string) {
  await this.openSiteDetailsTab();

  await expect(
    this.page.getByText(location, { exact: false })
  ).toBeVisible();
}

  async openProjectDetailsTab() {
    await this.page.getByTestId("tab-projectDetails").click();
  }

  async openSiteDetailsTab() {
    await this.page.getByTestId("tab-siteDetails").click();
  }

  async verifyBasicDetails(
    projectName: string,
    clientAccount: string,
    constructionType: string,
    siteType: string,
    projectType: string
  ) {
    await this.openProjectDetailsTab();

    await expect(this.page.locator('#content-wrapper').getByTestId('label-projectName')).toBeVisible();
    await expect(this.page.getByText(clientAccount, { exact: true })).toBeVisible();
    await expect(this.page.getByText(constructionType, { exact: true })).toBeVisible();
    await expect(this.page.getByText(siteType, { exact: true })).toBeVisible();
    await expect(this.page.getByText(projectType, { exact: true })).toBeVisible();
  }

  async verifySiteDetails(siteAddress: string, carpetArea: string) {
    await this.openSiteDetailsTab();

    await expect(
      this.page.getByText(siteAddress, { exact: false })
    ).toBeVisible();

    await expect(
      this.page.getByText(`Total Carpet Area: ${carpetArea} sqft`, { exact: false })
    ).toBeVisible();
  }
}
        