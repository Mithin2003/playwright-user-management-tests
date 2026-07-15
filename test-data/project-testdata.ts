import { faker } from "@faker-js/faker";
import { DropdownOptions } from "../enums/proj-creation.enum";
import { LOCATIONS } from "./location-testdata";

export function generateProjectData(overrides = {}) {

  const data = {
    leadName: "Mithin-jul09",
    accountName: faker.name.fullName(),
    pocEmail: faker.internet.email(),
    pocFirstName: faker.name.firstName(),
    pocLastName: faker.name.lastName(),
    pocDesignation: "testing",
    pocPhoneNo: faker.phone.number("+91##########"),

    projectLocation:
      LOCATIONS.INDIA[
        Math.floor(Math.random() * LOCATIONS.INDIA.length)
      ],

    floorName: "f1",
    carpetArea: "20",

    constructionType:
      DropdownOptions.ConstructionType.CORPORATE_OFFICE_1,

    siteType:
      DropdownOptions.Sitetype.FURNISHED,

    projectType: "Build (B)",
  };

  return {
    ...data,
    ...overrides,
  };
}