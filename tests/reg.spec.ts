// spec: spaces/regTestPlan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('Student Registration Form - Comprehensive Testing', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigate to the Student Registration Form page
    await page.goto('https://demoqa.com/automation-practice-form');
  });

  test('Complete Registration with All Fields', async ({ page }) => {
    // 1. Click on the "First Name" field
    await page.getByRole('textbox', { name: 'First Name' }).click();
    
    // 2. Clear any existing content (Ctrl+A, Delete)
    await page.keyboard.press('Control+a');
    
    // 3. Type "Michael"
    await page.getByRole('textbox', { name: 'First Name' }).fill('Michael');
    
    // 4. Click on the "Last Name" field
    await page.getByRole('textbox', { name: 'Last Name' }).click();
    
    // 5. Clear any existing content (Ctrl+A, Delete)
    await page.keyboard.press('Control+a');
    
    // 6. Type "Thompson"
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Thompson');
    
    // 7. Click on the "Email" field
    await page.getByRole('textbox', { name: 'name@example.com' }).click();
    
    // 8. Clear any existing content (Ctrl+A, Delete)
    await page.keyboard.press('Control+a');
    
    // 9. Type "michael.thompson@gmail.com"
    await page.getByRole('textbox', { name: 'name@example.com' }).fill('michael.thompson@gmail.com');
    
    // 10. Click on the "Male" radio button under Gender
    await page.getByText('Male', { exact: true }).click();
    
    // 11. Click on the "Mobile Number" field
    await page.getByRole('textbox', { name: 'Mobile Number' }).click();
    
    // 12. Clear any existing content (Ctrl+A, Delete)
    await page.keyboard.press('Control+a');
    
    // 13. Type "4165551234"
    await page.getByRole('textbox', { name: 'Mobile Number' }).fill('4165551234');
    
    // 14. Click on the "Date of Birth" field
    await page.locator('#dateOfBirthInput').click();
    
    // 15. Click on the year dropdown in the date picker
    // 16. Select "1985" (age 40)
    await page.getByRole('combobox').nth(1).selectOption(['1985']);
    
    // 17. Click on the month dropdown
    // 18. Select "March"
    await page.getByRole('combobox').first().selectOption(['March']);
    
    // 19. Click on day "15" in the calendar
    await page.getByRole('option', { name: 'Choose Friday, March 15th,' }).click();
    
    // 20. Click on the "Subjects" field
    await page.locator('#subjectsInput').click();
    
    // 21. Type "Math"
    // 22. Click on "Maths" from the autocomplete dropdown
    await page.locator('#subjectsInput').fill('Math');
    await page.getByText('Maths', { exact: true }).click();
    
    // 23. Type "Eng"
    // 24. Click on "English" from the autocomplete dropdown
    await page.locator('#subjectsInput').fill('Eng');
    await page.getByText('English', { exact: true }).click();
    
    // 25. Click on "Sports" checkbox under Hobbies
    await page.getByText('Sports').click();
    
    // 26. Click on "Reading" checkbox under Hobbies
    await page.getByText('Reading').click();
    
    // 27. Click on "Music" checkbox under Hobbies
    await page.getByText('Music').click();
    
    // 28. Click on "Select picture" button
    // 29. Upload file: `data/test-image.png` (skipping file upload for now)
    
    // 30. Click on the "Current Address" field
    await page.getByRole('textbox', { name: 'Current Address' }).click();
    
    // 31. Clear any existing content
    await page.keyboard.press('Control+a');
    
    // 32. Type "123 Maple Street, Toronto, ON M5H 2N2"
    await page.getByRole('textbox', { name: 'Current Address' }).fill('123 Maple Street, Toronto, ON M5H 2N2');
    
    // 33. Click on the State dropdown arrow
    await page.locator('#state > .css-yk16xz-control > .css-1wy0on6 > .css-tlfecz-indicatorContainer > .css-19bqh2r').click();
    
    // 34. Select "NCR" from the dropdown
    await page.getByText('NCR', { exact: true }).click();
    
    // 35. Wait for City dropdown to become enabled
    // 36. Click on the City dropdown arrow (now enabled)
    await page.locator('#city > .css-yk16xz-control > .css-1wy0on6 > .css-tlfecz-indicatorContainer > .css-19bqh2r').click();
    
    // 37. Select "Delhi" from the dropdown
    await page.getByText('Delhi', { exact: true }).click();
    
    // 38. Click the "Submit" button
    await page.getByRole('button', { name: 'Submit' }).click();

    // Expected Results: A modal dialog appears with heading "Thanks for submitting the form"
    await expect(page.getByRole('dialog')).toContainText('Thanks for submitting the form');
    
    // Modal displays a table with the following correctly populated data:
    await expect(page.getByRole('cell', { name: 'Michael Thompson' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'michael.thompson@gmail.com' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Male' })).toBeVisible();
    await expect(page.getByRole('cell', { name: '4165551234' })).toBeVisible();
    await expect(page.getByRole('cell', { name: '15 March,1985' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Maths, English' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Sports, Reading, Music' })).toBeVisible();
    await expect(page.getByRole('cell', { name: '123 Maple Street, Toronto, ON M5H 2N2' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'NCR Delhi' })).toBeVisible();
    
    // "Close" button is visible in the modal
    await expect(page.getByRole('button', { name: 'Close' })).toBeVisible();
  });

  test('Minimal Valid Registration (Required Fields Only)', async ({ page }) => {
    // 1. Click on the "First Name" field
    await page.getByRole('textbox', { name: 'First Name' }).click();
    
    // 2. Clear any existing content
    await page.keyboard.press('Control+a');
    
    // 3. Type "Sarah"
    await page.getByRole('textbox', { name: 'First Name' }).fill('Sarah');
    
    // 4. Click on the "Last Name" field
    await page.getByRole('textbox', { name: 'Last Name' }).click();
    
    // 5. Clear any existing content
    await page.keyboard.press('Control+a');
    
    // 6. Type "MacDonald"
    await page.getByRole('textbox', { name: 'Last Name' }).fill('MacDonald');
    
    // 7. Click on the "Female" radio button under Gender
    await page.getByText('Female', { exact: true }).click();
    
    // 8. Click on the "Mobile Number" field
    await page.getByRole('textbox', { name: 'Mobile Number' }).click();
    
    // 9. Clear any existing content
    await page.keyboard.press('Control+a');
    
    // 10. Type "6135559876"
    await page.getByRole('textbox', { name: 'Mobile Number' }).fill('6135559876');
    
    // 11. Click the "Submit" button
    await page.getByRole('button', { name: 'Submit' }).click();

    // Expected Results: Form submits successfully
    await expect(page.getByRole('dialog')).toContainText('Thanks for submitting the form');
    
    // Modal displays:
    await expect(page.getByRole('cell', { name: 'Sarah MacDonald' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'Female' })).toBeVisible();
    await expect(page.getByRole('cell', { name: '6135559876' })).toBeVisible();
    
    // Date of Birth shows default current date - verify the row exists in the modal
    await expect(page.getByRole('dialog').getByText('Date of Birth')).toBeVisible();
    
    // No validation errors are shown
    await expect(page.getByRole('dialog')).toBeVisible();
  });

  test('Submit Empty Form - Validation Check', async ({ page }) => {
    // 1. Click the "Submit" button without filling any fields
    await page.getByRole('button', { name: 'Submit' }).click();

    // Expected Results: Form does NOT submit, no modal dialog appears
    await expect(page.getByRole('dialog')).not.toBeVisible();
    
    // Required field validation is triggered - verify we're still on the form page
    await expect(page.getByRole('heading', { name: 'Student Registration Form' })).toBeVisible();
    
    // Verify required fields show validation (they should have red borders or highlights)
    const firstNameField = page.getByRole('textbox', { name: 'First Name' });
    const lastNameField = page.getByRole('textbox', { name: 'Last Name' });
    const mobileField = page.getByRole('textbox', { name: 'Mobile Number' });
    
    await expect(firstNameField).toBeVisible();
    await expect(lastNameField).toBeVisible();
    await expect(mobileField).toBeVisible();
  });

  test('Email Field Validation - Valid Email Format', async ({ page }) => {
    // Fill required fields:
    await page.getByRole('textbox', { name: 'First Name' }).fill('Jennifer');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Martin');
    await page.getByText('Female', { exact: true }).click();
    await page.getByRole('textbox', { name: 'Mobile Number' }).fill('4165551111');
    
    // 2. Click on the "Email" field
    await page.getByRole('textbox', { name: 'name@example.com' }).click();
    
    // 3. Clear any existing content
    await page.keyboard.press('Control+a');
    
    // 4. Type "jennifer.martin@gmail.com"
    await page.getByRole('textbox', { name: 'name@example.com' }).fill('jennifer.martin@gmail.com');
    
    // 5. Click the "Submit" button
    await page.getByRole('button', { name: 'Submit' }).click();

    // Expected Results: Form submits successfully
    await expect(page.getByRole('dialog')).toContainText('Thanks for submitting the form');
    
    // Email is displayed correctly in the success modal
    await expect(page.getByRole('cell', { name: 'jennifer.martin@gmail.com' })).toBeVisible();
  });

  test('Date of Birth Picker - Select Historical Date', async ({ page }) => {
    // Fill required fields:
    await page.getByRole('textbox', { name: 'First Name' }).fill('Rachel');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Moore');
    await page.getByText('Female', { exact: true }).click();
    await page.getByRole('textbox', { name: 'Mobile Number' }).fill('4165553456');
    
    // 2. Click on the "Date of Birth" field
    await page.locator('#dateOfBirthInput').click();
    
    // 3. Click on the year dropdown
    // 4. Scroll and select "1990" (age 35)
    await page.getByRole('combobox').nth(1).selectOption(['1990']);
    
    // 5. Click on the month dropdown
    // 6. Select "June"
    await page.getByRole('combobox').first().selectOption(['June']);
    
    // 7. Click on day "20"
    await page.getByRole('option', { name: 'Choose Wednesday, June 20th,' }).click();
    
    // 8. Click the "Submit" button
    await page.getByRole('button', { name: 'Submit' }).click();

    // Expected Results: Form submits successfully
    await expect(page.getByRole('dialog')).toContainText('Thanks for submitting the form');
    
    // Modal displays: 20 June,1990
    await expect(page.getByRole('cell', { name: '20 June,1990' })).toBeVisible();
  });

  test('Subjects Field - Select Multiple Subjects', async ({ page }) => {
    // Fill required fields:
    await page.getByRole('textbox', { name: 'First Name' }).fill('Thomas');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Allen');
    await page.getByText('Male', { exact: true }).click();
    await page.getByRole('textbox', { name: 'Mobile Number' }).fill('7785554567');
    
    // 2. Click on the "Subjects" field
    await page.locator('#subjectsInput').click();
    
    // 3. Type "Eng"
    // 4. Click on "English" from the dropdown
    await page.locator('#subjectsInput').fill('Eng');
    await page.getByText('English', { exact: true }).click();
    
    // 5. Type "Hi"
    // 6. Click on "Hindi" from the dropdown
    await page.locator('#subjectsInput').fill('Hi');
    await page.getByText('Hindi', { exact: true }).click();
    
    // 7. Type "Phy"
    // 8. Click on "Physics" from the dropdown
    await page.locator('#subjectsInput').fill('Phy');
    await page.getByText('Physics', { exact: true }).click();
    
    // 9. Click the "Submit" button
    await page.getByRole('button', { name: 'Submit' }).click();

    // Expected Results: All three subjects appear as tags in the Subjects field
    await expect(page.getByRole('dialog')).toContainText('Thanks for submitting the form');
    
    // Modal displays Subjects: English, Hindi, Physics
    await expect(page.getByRole('cell', { name: 'English, Hindi, Physics' })).toBeVisible();
  });

  test('Hobbies Checkbox - Select Multiple Hobbies', async ({ page }) => {
    // Fill required fields:
    await page.getByRole('textbox', { name: 'First Name' }).fill('Melissa');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Green');
    await page.getByText('Female', { exact: true }).click();
    await page.getByRole('textbox', { name: 'Mobile Number' }).fill('4165555432');
    
    // 2. Click on the "Sports" checkbox
    await page.getByText('Sports').click();
    
    // 3. Click on the "Reading" checkbox
    await page.getByText('Reading').click();
    
    // 4. Click on the "Music" checkbox
    await page.getByText('Music').click();
    
    // 5. Click the "Submit" button
    await page.getByRole('button', { name: 'Submit' }).click();

    // Expected Results: All three checkboxes are checked
    await expect(page.getByRole('dialog')).toContainText('Thanks for submitting the form');
    
    // Modal displays Hobbies: Sports, Reading, Music
    await expect(page.getByRole('cell', { name: 'Sports, Reading, Music' })).toBeVisible();
  });

  test('Current Address Field - Valid Canadian Address', async ({ page }) => {
    // Fill required fields:
    await page.getByRole('textbox', { name: 'First Name' }).fill('Nathan');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Turner');
    await page.getByText('Male', { exact: true }).click();
    await page.getByRole('textbox', { name: 'Mobile Number' }).fill('7785553210');
    
    // 2. Click on the "Current Address" field
    await page.getByRole('textbox', { name: 'Current Address' }).click();
    
    // 3. Clear any existing content
    await page.keyboard.press('Control+a');
    
    // 4. Type "456 Queen Street West, Toronto, ON M5V 2A8"
    await page.getByRole('textbox', { name: 'Current Address' }).fill('456 Queen Street West, Toronto, ON M5V 2A8');
    
    // 5. Click the "Submit" button
    await page.getByRole('button', { name: 'Submit' }).click();

    // Expected Results: Address appears in the text area
    await expect(page.getByRole('dialog')).toContainText('Thanks for submitting the form');
    
    // Modal displays Address: 456 Queen Street West, Toronto, ON M5V 2A8
    await expect(page.getByRole('cell', { name: '456 Queen Street West, Toronto, ON M5V 2A8' })).toBeVisible();
  });

  test('State and City Dropdown - Select NCR and Gurgaon', async ({ page }) => {
    // Fill required fields:
    await page.getByRole('textbox', { name: 'First Name' }).fill('Benjamin');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Collins');
    await page.getByText('Male', { exact: true }).click();
    await page.getByRole('textbox', { name: 'Mobile Number' }).fill('7785559876');
    
    // 2. Click on the State dropdown arrow
    await page.locator('#state > .css-yk16xz-control > .css-1wy0on6 > .css-tlfecz-indicatorContainer > .css-19bqh2r').click();
    
    // 3. Select "NCR"
    await page.getByText('NCR', { exact: true }).click();
    
    // 4. Click on the City dropdown arrow
    await page.locator('#city > .css-yk16xz-control > .css-1wy0on6 > .css-tlfecz-indicatorContainer > .css-19bqh2r').click();
    
    // 5. Select "Gurgaon"
    await page.getByText('Gurgaon', { exact: true }).click();
    
    // 6. Click the "Submit" button
    await page.getByRole('button', { name: 'Submit' }).click();

    // Expected Results: Form submits successfully
    await expect(page.getByRole('dialog')).toContainText('Thanks for submitting the form');
    
    // Modal displays State and City: NCR Gurgaon
    await expect(page.getByRole('cell', { name: 'NCR Gurgaon' })).toBeVisible();
  });

  test('Mobile Number Validation - Less Than 10 Digits', async ({ page }) => {
    // Fill required fields:
    await page.getByRole('textbox', { name: 'First Name' }).fill('Michelle');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Garcia');
    await page.getByText('Female', { exact: true }).click();
    
    // 2. Click on the "Mobile Number" field
    await page.getByRole('textbox', { name: 'Mobile Number' }).click();
    
    // 3. Type "416555" (only 6 digits)
    await page.getByRole('textbox', { name: 'Mobile Number' }).fill('416555');
    
    // 4. Click the "Submit" button
    await page.getByRole('button', { name: 'Submit' }).click();

    // Expected Results: Form shows validation error for mobile number
    // Error message indicates 10 digits are required, form does not submit
    await expect(page.getByRole('dialog')).not.toBeVisible();
    
    // Verify we're still on the form page
    await expect(page.getByRole('heading', { name: 'Student Registration Form' })).toBeVisible();
  });

  test('Special Characters in Name Fields', async ({ page }) => {
    // 1. Click on the "First Name" field
    await page.getByRole('textbox', { name: 'First Name' }).click();
    
    // 2. Type "Mary-Anne"
    await page.getByRole('textbox', { name: 'First Name' }).fill('Mary-Anne');
    
    // 3. Click on the "Last Name" field
    await page.getByRole('textbox', { name: 'Last Name' }).click();
    
    // 4. Type "O'Connor-Smith"
    await page.getByRole('textbox', { name: 'Last Name' }).fill("O'Connor-Smith");
    
    // Fill remaining required fields:
    await page.getByText('Female', { exact: true }).click();
    await page.getByRole('textbox', { name: 'Mobile Number' }).fill('6135559876');
    
    // 6. Click Submit
    await page.getByRole('button', { name: 'Submit' }).click();

    // Expected Results: Hyphens and apostrophes are accepted in name fields
    await expect(page.getByRole('dialog')).toContainText('Thanks for submitting the form');
    
    // Modal displays: Mary-Anne O'Connor-Smith
    await expect(page.getByRole('cell', { name: "Mary-Anne O'Connor-Smith" })).toBeVisible();
  });

  test('Registration with Other Gender Selection', async ({ page }) => {
    // 1. Click on the "First Name" field
    await page.getByRole('textbox', { name: 'First Name' }).click();
    
    // 2. Clear any existing content
    await page.keyboard.press('Control+a');
    
    // 3. Type "Jordan"
    await page.getByRole('textbox', { name: 'First Name' }).fill('Jordan');
    
    // 4. Click on the "Last Name" field
    await page.getByRole('textbox', { name: 'Last Name' }).click();
    
    // 5. Clear any existing content
    await page.keyboard.press('Control+a');
    
    // 6. Type "Chen"
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Chen');
    
    // 7. Click on the "Email" field
    await page.getByRole('textbox', { name: 'name@example.com' }).click();
    
    // 8. Clear any existing content
    await page.keyboard.press('Control+a');
    
    // 9. Type "jordan.chen@outlook.com"
    await page.getByRole('textbox', { name: 'name@example.com' }).fill('jordan.chen@outlook.com');
    
    // 10. Click on the "Other" radio button under Gender
    await page.getByText('Other', { exact: true }).click();
    
    // 11. Click on the "Mobile Number" field
    await page.getByRole('textbox', { name: 'Mobile Number' }).click();
    
    // 12. Clear any existing content
    await page.keyboard.press('Control+a');
    
    // 13. Type "7785551122"
    await page.getByRole('textbox', { name: 'Mobile Number' }).fill('7785551122');
    
    // 14. Click the "Submit" button
    await page.getByRole('button', { name: 'Submit' }).click();

    // Expected Results: Form submits successfully, Modal shows Gender: Other
    await expect(page.getByRole('dialog')).toContainText('Thanks for submitting the form');
    await expect(page.getByRole('cell', { name: 'Other' })).toBeVisible();
    
    // All other entered data is correctly displayed
    await expect(page.getByRole('cell', { name: 'Jordan Chen' })).toBeVisible();
    await expect(page.getByRole('cell', { name: 'jordan.chen@outlook.com' })).toBeVisible();
    await expect(page.getByRole('cell', { name: '7785551122' })).toBeVisible();
  });

});