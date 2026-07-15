# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: project.spec.ts >> create new project
- Location: tests\project.spec.ts:42:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Mumbai, Maharashtra, India')
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByText('Mumbai, Maharashtra, India')

```

```yaml
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- img
- button "Ask mAIa":
  - img "Ask mAIa"
  - img
- separator
- img
- text: M Download the Vizdom App
- img
- button:
  - img
- text: Mithin-jul09
- img
- tablist "individual-project-tabs":
  - tab "Project" [selected]
  - tab "Design"
  - tab "Estimates"
  - tab "Execution"
  - tab "Documents"
  - tab "Client"
- img
- paragraph: Approvals
- text: "85"
- img
- text: "09"
- tabpanel "Project":
  - tablist "project-tabs":
    - tab "Summary"
    - tab "Project Details"
    - tab "Site Details" [selected]
    - tab "Site Recee"
    - tab "Project Team"
  - tabpanel "Estimates":
    - text: FSINBO26270499
    - link "Mithin-jul09":
      - /url: /user/sales?lead_name=Mithin-jul09&country=IN#Sales Tracker
    - img
    - text: "Total Carpet Area: 20 sqft"
    - img
    - text: "Login Date: 09.07.2026"
    - button "Edit Details":
      - img
      - text: Edit Details
    - img
    - text: Floor Details Show Details
    - img
    - text: Total No. of Floors 1 Floor
    - img
    - text: Total Carpet Area 20 sqft. ₹ Probable Closing Amount (Pre-Sales) -
    - img
    - text: Site Details
    - img
    - textbox "Enter a location" [disabled]
    - button "Keyboard shortcuts"
    - region "Map"
    - menubar:
      - menuitemradio "Show street map" [checked]: Map
      - menuitemradio "Show satellite imagery": Satellite
    - button "Toggle fullscreen view"
    - button "Map camera controls"
    - button "Drag Pegman onto the map to open Street View":
      - img "Street View Pegman Control"
    - link "Open this area in Google Maps (opens a new window)":
      - /url: https://maps.google.com/maps?ll=19.064386,72.913204&z=15&t=m&hl=en-US&gl=US&mapclient=apiv3
      - img "Google"
    - button "Keyboard shortcuts"
    - text: Map data ©2026
    - link "Terms (opens in new tab)":
      - /url: https://www.google.com/intl/en-US_US/help/terms_maps.html
      - text: Terms
    - link "Report a map error (opens in new tab)":
      - /url: https://www.google.com/maps/@19.0643855,72.9132043,15z/data=!10m1!1e1!12b1?source=apiv3&rapsrc=apiv3
      - text: Report a map error
    - text: Site Address
    - textbox [disabled]: Indian Oil Nagar, Shivaji Nagar, Mumbai Suburban, Konkan Division
    - paragraph
    - text: Pin Code
    - textbox [disabled]: "400043"
    - paragraph
    - text: City
    - textbox [disabled]: Mumbai
    - paragraph
    - text: State
    - textbox [disabled]: Maharashtra
    - paragraph
    - text: Country
    - textbox [disabled]: IN
    - paragraph
```

# Test source

```ts
  61  | 
  62  |   async enterContactPerson(
  63  |     email: string,
  64  |     firstName: string,
  65  |     lastName: string,
  66  |     designation: string,
  67  |     phoneNumber: string
  68  |   ) {
  69  |     await expect(this.page.getByTestId("button-addMore")).toBeVisible();
  70  | 
  71  |     await this.page.getByTestId("text-field-emailID-0").fill(email);
  72  |     await this.page.getByTestId("text-field-firstName-0").fill(firstName);
  73  |     await this.page.getByTestId("text-field-lastName-0").fill(lastName);
  74  |     await this.page.getByTestId("text-field-designation-0").fill(designation);
  75  |     await this.page.getByTestId("text-field-phoneNumber-0").fill(phoneNumber);
  76  | 
  77  |     await this.page.getByTestId("button-next").click();
  78  |   }
  79  | 
  80  |   async enterFloorDetails(floorName: string, carpetArea: string) {
  81  |     await expect(this.page.getByTestId("label-totalCarpetArea")).toBeVisible();
  82  | 
  83  |     await this.page.getByTestId("text-field-floorName-0").fill(floorName);
  84  |     await this.page.getByTestId("text-field-carpetArea-0").fill(carpetArea);
  85  |   }
  86  | 
  87  |   async createProject() {
  88  |     await expect(this.page.getByTestId("button-createProject")).toBeVisible();
  89  |     await this.page.getByTestId("button-createProject").click();
  90  |   }
  91  | 
  92  |   async verifyProjectCreatedSuccessfully() {
  93  |   await expect(
  94  |     this.page.locator('//*[text()="Project Created Successfully"]')
  95  |   ).toBeVisible();
  96  | 
  97  |   await expect(this.page.getByTestId("button-viewProject")).toBeVisible();
  98  |   await this.page.getByTestId("button-viewProject").click();
  99  | 
  100 |   await expect(this.page.getByTestId("button-editDetails")).toBeVisible();
  101 | } 
  102 | 
  103 | async openEditDetails() {
  104 |   await expect(this.page.getByTestId("button-editDetails")).toBeVisible();
  105 |   await this.page.getByTestId("button-editDetails").click();
  106 | }
  107 | 
  108 | async updateLocation(location: string) {
  109 |   await expect(this.page.getByTestId("text-field-location")).toBeVisible();
  110 | 
  111 |   await this.page.getByTestId("text-field-location").fill(location);
  112 | 
  113 |   await this.page.waitForTimeout(2000);
  114 | 
  115 |   await this.page.keyboard.press("ArrowDown");
  116 |   await this.page.keyboard.press("Enter");
  117 | }
  118 | 
  119 | async saveUpdatedDetails() {
  120 |   await expect(this.page.getByTestId("button-saveChanges")).toBeVisible();
  121 |   await this.page.getByTestId("button-saveChanges").click();
  122 | }
  123 | 
  124 | async verifyUpdatedLocation(location: string) {
  125 |   await this.openSiteDetailsTab();
  126 | 
  127 |   await expect(
  128 |     this.page.getByText(location, { exact: false })
  129 |   ).toBeVisible();
  130 | }
  131 | 
  132 |   async openProjectDetailsTab() {
  133 |     await this.page.getByTestId("tab-projectDetails").click();
  134 |   }
  135 | 
  136 |   async openSiteDetailsTab() {
  137 |     await this.page.getByTestId("tab-siteDetails").click();
  138 |   }
  139 | 
  140 |   async verifyBasicDetails(
  141 |     projectName: string,
  142 |     clientAccount: string,
  143 |     constructionType: string,
  144 |     siteType: string,
  145 |     projectType: string
  146 |   ) {
  147 |     await this.openProjectDetailsTab();
  148 | 
  149 |     await expect(this.page.locator('#content-wrapper').getByTestId('label-projectName')).toBeVisible();
  150 |     await expect(this.page.getByText(clientAccount, { exact: true })).toBeVisible();
  151 |     await expect(this.page.getByText(constructionType, { exact: true })).toBeVisible();
  152 |     await expect(this.page.getByText(siteType, { exact: true })).toBeVisible();
  153 |     await expect(this.page.getByText(projectType, { exact: true })).toBeVisible();
  154 |   }
  155 | 
  156 |   async verifySiteDetails(siteAddress: string, carpetArea: string) {
  157 |     await this.openSiteDetailsTab();
  158 | 
  159 |     await expect(
  160 |       this.page.getByText(siteAddress, { exact: false })
> 161 |     ).toBeVisible();
      |       ^ Error: expect(locator).toBeVisible() failed
  162 | 
  163 |     await expect(
  164 |       this.page.getByText(`Total Carpet Area: ${carpetArea} sqft`, { exact: false })
  165 |     ).toBeVisible();
  166 |   }
  167 | }
  168 |         
```