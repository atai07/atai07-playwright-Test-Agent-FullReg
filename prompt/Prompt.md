Web:
Registration
https://demoqa.com/automation-practice-form

Project Overview:
Build a Playwright Test Automation framework with "Playwright Test Agent".

Key Feature to Test.

1. User Registration Process.

prerequisites for using the new Playwright Test Agents
0. Set up Playwright project.
1. Playwright v1.56, October 2025
2. Node.js 18+ (recommended: Node 20 or 22 LTS)
3. VS Code + MCP Support
   - VS Code  v1.105, September 2025
   - Github Copilot Chat
   - Model Context Protocol (MCP)


----------------------------------------------------------------------------------------------------------

Agent / Manually:
Create utils folder in the project, wwhere I'll keep test data (Eg: Image, files) and use in the project.

---------------------------------------------------------------------------------------------------------------------
************************************************************************************************************

Agent: 
Install Playwright Test Agents for this project, with:
npx playwright init-agents --loop=vscode
************************************************************************************************************






**************************************************************************
FOR Project   Sample use
**************************************************************************
---------------------------------------------------------------------------------------------------------------------

==========================================
******************************************
==========================================

Playwright Planner

Go to https://demoqa.com/automation-practice-form and generate a detailed test plan for the **Registration** feature.
create `spaces` folder of root of the project and save it as `regTestPlan.md`.

Action Handling Rules
- Always use Canadian Name, Address and Phone Number as Test Data.
- For every input field: click → clear → insert data.
- Follow field-specific instructions carefully.
- For dropdowns, always: 
	1. Click the dropdown arrow. 
	2. Select the correct option.
- If selecting an option causes additional fields to appear, fill them and describe in `regTestPlan.md`.
- For date of birth, use a random age between 25–55 years.
- If dropdowns, checkboxes, or radio buttons support multiple selections, include all applicable choices.
- Always upload image, file from project data forlder. 

Expected Output:
- A detailed, structured test plan (`regTestPlan.md`) containing:
	- Positive and negative test scenarios.
	- Edge cases for user states (Active, Inactive, Expired)
	- Validation and error conditions.
	- Pre-conditions, test data, and expected outcomes.
	- Organized headings and step-by-step instructions.
	- Step-by-step Test Procedures with Expected Results


==========================================
******************************************
==========================================

Playwright TEST GENERATOR: 

Prompt:
Context:
Go to `https://demoqa.com/automation-practice-form`
Use the `RegTestPlan.md` file as the single source of truth for test scenarios from 1.1 to 2.5 and expected behaviors.
Generate or update a Playwright test file named `reg.spec.ts` inside the tests folder.


Action Handling Rules
General
	- Read and analyze all scenarios from `RegTestPlan.md`.
	- Keep assertions descriptive and use `expect` consistently.

Locator Guidelines
	- Prefer: getByRole, getByLabel, getByPlaceholder, getByText, or locator('[data-testid="..."]').
	- Avoid brittle selectors like CSS classes or XPath unless necessary.
	- If a locator is dynamic, use parent-child selectors such as: 
			page.locator('#Resources div.css-il24cc')
	- If partial class matching is required:
			page.locator('[class*="css-dhjjgj"]')
	- Include locators for:
			- Validation messages
			- Page Header (H1, H2, H3), image , Video, files
			- Warning or error alerts
			- Conditional or dynamically appearing fields
	- Use test.describe and test() blocks aligned with each scenario.

Data and Behavior Rules
	- User data from Data folder and files.
	- For phone fields, click → clear → enter a valid Canadian number with country code.
	- For dropdowns, always: 
		1. Click the dropdown arrow. 
		2. Select the correct option.
	- For date of birth, use a random age between 25–55 years.
	- If dropdowns, checkboxes, or radio buttons support multiple selections, include all applicable choices.

Consistency and Quality
	- Use consistent TypeScript naming for locators and action methods.
	- Keep each locator aligned with its step in `RegTestPlan.md`.
	- Use async/await properly; ensure all actions are deterministic.
	- Update test references and imports across the project for consistency.

Expected Output:
Updated `reg.spec.ts` file containing:
	- All test cases defined in `RegTestPlan.md`
	- Proper locator usage and validation coverage
	- Clean TypeScript structure, ready for execution.

==========================================

Prompt: 
Now look the Test Scenario from 3.1 to 3.5, 
Generate or update a Playwright test in same file by useing the locator you already generated 
at Test Scenario from 1.1 to 2.5



==========================================
******************************************
==========================================

Playwright TEST HEALER

Prompt 01:
Run the reg.space.ts and fix the all issues related to locators.


Prompt 02:

Run the "Minimal Valid Registration (Required Fields Only)" `reg.space.ts` and fix it:
 // Date of Birth shows default current date
  178 |     await expect(page.getByText('Date of Birth')).toBeVisible();


Prompt 03:
Fix here:
163 | await expect(page.getByText('Female')).toBeVisible();

---------------------------------------------------------------------------------------------------------------------
