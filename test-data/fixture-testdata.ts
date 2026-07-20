import { test as baseTest } from '@playwright/test';
import VizdomuserTestData from '../test-data/usermanagement-testdata';
export interface TestDataTypes {
usertestData : VizdomuserTestData;
}
export const vizdomTestDataFixtures = baseTest.extend<TestDataTypes>({
  usertestData: async ({}, use) => {
    await use(new VizdomuserTestData());
  },
});