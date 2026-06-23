    import { expect, test } from "@playwright/test";
    import { faker } from "@faker-js/faker";
    import { DropdownOptions } from "../enums/proj-creation.enum";
    import { ProjectCreationPage } from "../pages/project-creation.page";
    import { ProjectDetailsPage } from "../pages/project-details.page";

    const LOGIN_SESSION = "login-session.json";
    const LEAD_NAME = "mithinjun-22";
    const ACCOUNT_NAME = faker.name.fullName();
    const POCEMAIL = faker.internet.email();
    const POC_FIRSTNAME = faker.name.firstName();
    const POC_LASTNAME = faker.name.lastName();
    const POC_DESIGNATION = "testing";
    const POC_PHONENO = faker.phone.number("+91##########");
    const INDIAN_LOCATIONS = [
    "Hyderabad, Telangana, India",
    "Bengaluru, Karnataka, India",
    "Mumbai, Maharashtra, India",
    "Pune, Maharashtra, India",
    "Chennai, Tamil Nadu, India",
    ];

    const PROJECT_LOCATION =
    INDIAN_LOCATIONS[Math.floor(Math.random() * INDIAN_LOCATIONS.length)];

    const FLOOR_NAME = "f1";
    const CARPET_AREA = "20";
    const CONSTRUCTION_TYPE = DropdownOptions.ConstructionType.CORPORATE_OFFICE_1;
    const SITE_TYPE = DropdownOptions.Sitetype.FURNISHED;
    const PROJECT_TYPE = "Build (B)";

    test.use({ storageState: LOGIN_SESSION });

    test("create new project", async ({ page }) => {
    const projectCreationPage = new ProjectCreationPage(page);
    const projectDetailsPage = new ProjectDetailsPage(page);

    await page.goto("https://vizdom-dev.flipspaces.app");

    await expect(page.locator('//*[text()="Approvals"]')).toBeVisible();

    await page.getByTestId("button-createNewProject").click();

    await page.getByTestId("dropdown-country").click();
    await page.getByRole("option", { name: "IN" }).click();

    await page.getByTestId("dropdown-lead").click();
    await page.getByTestId("dropdown-lead").fill(LEAD_NAME);
    await page.getByTestId('option-leadName-mithinjun-22').click();

    // await page.getByTestId("button-add").click();

    await projectCreationPage.enterAccountName(ACCOUNT_NAME);
    await projectCreationPage.enterClientDetails(
        POCEMAIL,
        POC_FIRSTNAME,
        POC_LASTNAME,
        POC_DESIGNATION,
        POC_PHONENO,
        DropdownOptions.TypeOfInd.TECHNOLOGY,
        DropdownOptions.LeadSource.ONLINE,
        DropdownOptions.ClientType.PRIVATE_LIMITED_COMPANY,
        DropdownOptions.ClientClass.c1
    );

    await projectCreationPage.selectProjectType(
        CONSTRUCTION_TYPE,
        SITE_TYPE
    );

    await projectCreationPage.enterLocation(PROJECT_LOCATION);

    await projectCreationPage.enterContactPerson(
        POCEMAIL,
        POC_FIRSTNAME,
        POC_LASTNAME,
        POC_DESIGNATION,
        POC_PHONENO
    );

    await projectCreationPage.enterFloorDetails(FLOOR_NAME, CARPET_AREA);

    await projectCreationPage.createProject();

    await projectCreationPage.verifyProjectCreatedSuccessfully();

   await projectDetailsPage.verifyBasicDetails(
  LEAD_NAME,
  ACCOUNT_NAME,
  CONSTRUCTION_TYPE,
  SITE_TYPE,
  PROJECT_TYPE
);

await projectDetailsPage.verifySiteDetails(
  PROJECT_LOCATION,
  CARPET_AREA
);
    });