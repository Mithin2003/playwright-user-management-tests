import { mergeTests } from "playwright/test";
import { vizdomTestDataFixtures } from "../test-data/fixture-testdata";

export const test = mergeTests(vizdomTestDataFixtures)