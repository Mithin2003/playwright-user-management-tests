import { expect, test } from "@playwright/test";
import { DropdownOptions } from "../enums/proj-creation.enum";
import { ProjectCreationPage } from "../pages/project-creation.page";
import { generateProjectData } from "../test-data/project-testdata";
const LOGIN_SESSION = "login-session.json";




test.use({ storageState: LOGIN_SESSION });

test("create new project", async ({ page }) => {
  const projectCreationPage = new ProjectCreationPage(page);
  const projectData = generateProjectData();
  const updatedData = generateProjectData({
   projectLocation: "pune, Maharashtra, India",
});

  await page.goto("https://vizdom-dev.flipspaces.app");

  await expect(page.locator('//*[text()="Approvals"]')).toBeVisible();

  await page.getByTestId("button-createNewProject").click();

  await page.getByTestId("dropdown-country").click();
  await page.getByRole("option", { name: "IN" }).click();

  await page.getByTestId("dropdown-lead").click();
  await page.getByTestId("dropdown-lead").fill(projectData.leadName);
  await page.getByTestId(`option-leadName-${projectData.leadName}`).click();

  await projectCreationPage.enterAccountName(projectData.accountName);

  await projectCreationPage.enterClientDetails(
    projectData.pocEmail,
    projectData.pocFirstName,
    projectData.pocLastName,
    projectData.pocDesignation,
    projectData.pocPhoneNo,
    DropdownOptions.TypeOfInd.TECHNOLOGY,
    DropdownOptions.LeadSource.ONLINE,
    DropdownOptions.ClientType.PRIVATE_LIMITED_COMPANY,
    DropdownOptions.ClientClass.c1
  );

  await projectCreationPage.selectProjectType(
    projectData.constructionType,
    projectData.siteType
  );

  await projectCreationPage.enterLocation(projectData.projectLocation);

  await projectCreationPage.enterContactPerson(
    projectData.pocEmail,
    projectData.pocFirstName,
    projectData.pocLastName,
    projectData.pocDesignation,
    projectData.pocPhoneNo
  );

  await projectCreationPage.enterFloorDetails(
    projectData.floorName,
    projectData.carpetArea
  );

  await projectCreationPage.createProject();

  await projectCreationPage.verifyProjectCreatedSuccessfully();

  await projectCreationPage.verifyBasicDetails(
    projectData.leadName,
    projectData.accountName,
    projectData.constructionType,
    projectData.siteType,
    projectData.projectType
  );

  await projectCreationPage.verifySiteDetails(
    projectData.projectLocation,
    projectData.carpetArea
  );

await projectCreationPage.openEditDetails();

await projectCreationPage.updateLocation(updatedData.projectLocation);

await projectCreationPage.saveUpdatedDetails();

await projectCreationPage.verifyUpdatedLocation(
  updatedData.projectLocation
);
});


