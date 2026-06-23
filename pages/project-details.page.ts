import { expect, Page } from "@playwright/test";
import { BasePage } from "../base/base.page";

export class ProjectDetailsPage extends BasePage {
  constructor(page: Page) {
    super(page);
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

    await expect(this.page.getByText(projectName, { exact: true })).toBeVisible();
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