# Student Registration Form - Comprehensive Test Plan

## Application Overview

The Student Registration Form at https://demoqa.com/automation-practice-form is a web-based form designed to collect student information. The application features:

- **Basic Information**: First name, last name, email, gender, and mobile number fields
- **Date Selection**: Interactive date picker with month/year dropdowns and calendar view
- **Autocomplete Subjects**: Multi-select autocomplete field for subjects
- **Multiple Choice Options**: Checkboxes for hobbies selection
- **File Upload**: Picture upload functionality
- **Address Information**: Text area for current address
- **Dependent Dropdowns**: State and city selection where city options depend on selected state
- **Form Validation**: Required field validation for first name, last name, gender, and mobile number
- **Success Modal**: Displays submitted data in a modal dialog upon successful submission

## Test Data Standards

All test scenarios use Canadian test data:
- **Names**: Common Canadian first and last names
- **Addresses**: Valid Canadian addresses with proper format
- **Phone Numbers**: Canadian phone numbers in format (10 digits)
- **Age Range**: Random ages between 25-55 years for date of birth
- **Test Files**: Located in `data/` folder of the project

## Test Scenarios

### 1. Valid Registration - Complete Form Submission

**Seed:** `tests/seed.spec.ts`

**Pre-conditions:** 
- Browser is open and navigated to the registration form
- Form is in fresh/blank state
- Test files are available in data folder

#### 1.1 Complete Registration with All Fields

**Steps:**
1. Click on the "First Name" field
2. Clear any existing content (Ctrl+A, Delete)
3. Type "Michael"
4. Click on the "Last Name" field
5. Clear any existing content (Ctrl+A, Delete)
6. Type "Thompson"
7. Click on the "Email" field
8. Clear any existing content (Ctrl+A, Delete)
9. Type "michael.thompson@gmail.com"
10. Click on the "Male" radio button under Gender
11. Click on the "Mobile Number" field
12. Clear any existing content (Ctrl+A, Delete)
13. Type "4165551234"
14. Click on the "Date of Birth" field
15. Click on the year dropdown in the date picker
16. Select "1985" (age 40)
17. Click on the month dropdown
18. Select "March"
19. Click on day "15" in the calendar
20. Click on the "Subjects" field
21. Type "Math"
22. Click on "Maths" from the autocomplete dropdown
23. Type "Eng"
24. Click on "English" from the autocomplete dropdown
25. Click on "Sports" checkbox under Hobbies
26. Click on "Reading" checkbox under Hobbies
27. Click on "Music" checkbox under Hobbies
28. Click on "Select picture" button
29. Upload file: `data/test-image.png`
30. Click on the "Current Address" field
31. Clear any existing content
32. Type "123 Maple Street, Toronto, ON M5H 2N2"
33. Click on the State dropdown arrow
34. Select "NCR" from the dropdown
35. Click on the City dropdown arrow (now enabled)
36. Select "Delhi" from the dropdown
37. Click the "Submit" button

**Expected Results:**
- A modal dialog appears with heading "Thanks for submitting the form"
- Modal displays a table with the following correctly populated data:
  - Student Name: Michael Thompson
  - Student Email: michael.thompson@gmail.com
  - Gender: Male
  - Mobile: 4165551234
  - Date of Birth: 15 March,1985
  - Subjects: Maths, English
  - Hobbies: Sports, Reading, Music
  - Picture: test-image.png
  - Address: 123 Maple Street, Toronto, ON M5H 2N2
  - State and City: NCR Delhi
- "Close" button is visible in the modal

#### 1.2 Minimal Valid Registration (Required Fields Only)

**Steps:**
1. Click on the "First Name" field
2. Clear any existing content
3. Type "Sarah"
4. Click on the "Last Name" field
5. Clear any existing content
6. Type "MacDonald"
7. Click on the "Female" radio button under Gender
8. Click on the "Mobile Number" field
9. Clear any existing content
10. Type "6135559876"
11. Click the "Submit" button

**Expected Results:**
- Form submits successfully
- Modal dialog appears with heading "Thanks for submitting the form"
- Modal displays:
  - Student Name: Sarah MacDonald
  - Gender: Female
  - Mobile: 6135559876
  - Date of Birth: 28 October,2025 (default current date)
  - All other fields (Email, Subjects, Hobbies, Picture, Address, State and City) are empty
- No validation errors are shown

#### 1.3 Registration with "Other" Gender Selection

**Steps:**
1. Click on the "First Name" field
2. Clear any existing content
3. Type "Jordan"
4. Click on the "Last Name" field
5. Clear any existing content
6. Type "Chen"
7. Click on the "Email" field
8. Clear any existing content
9. Type "jordan.chen@outlook.com"
10. Click on the "Other" radio button under Gender
11. Click on the "Mobile Number" field
12. Clear any existing content
13. Type "7785551122"
14. Click the "Submit" button

**Expected Results:**
- Form submits successfully
- Modal shows Gender: Other
- All other entered data is correctly displayed

### 2. Field Validation - Required Fields

**Seed:** `tests/seed.spec.ts`

**Pre-conditions:** Form is in fresh/blank state

#### 2.1 Submit Empty Form

**Steps:**
1. Click the "Submit" button without filling any fields

**Expected Results:**
- Form does NOT submit
- Required field validation is triggered
- First Name field shows visual validation error (red border or highlight)
- Last Name field shows visual validation error
- Mobile Number field shows visual validation error
- No modal dialog appears
- User remains on the form page

#### 2.2 Missing First Name

**Steps:**
1. Leave "First Name" field empty
2. Click on the "Last Name" field
3. Type "Wilson"
4. Click on the "Male" radio button
5. Click on the "Mobile Number" field
6. Type "4165554321"
7. Click the "Submit" button

**Expected Results:**
- Form does NOT submit
- First Name field shows validation error
- No modal appears

#### 2.3 Missing Last Name

**Steps:**
1. Click on the "First Name" field
2. Type "David"
3. Leave "Last Name" field empty
4. Click on the "Female" radio button
5. Click on the "Mobile Number" field
6. Type "6045556789"
7. Click the "Submit" button

**Expected Results:**
- Form does NOT submit
- Last Name field shows validation error
- No modal appears

#### 2.4 Missing Gender Selection

**Steps:**
1. Click on the "First Name" field
2. Type "Emily"
3. Click on the "Last Name" field
4. Type "Brown"
5. Do NOT select any gender option
6. Click on the "Mobile Number" field
7. Type "4165559999"
8. Click the "Submit" button

**Expected Results:**
- Form does NOT submit
- Gender field shows validation error (likely highlighting the entire Gender section)
- No modal appears

#### 2.5 Missing Mobile Number

**Steps:**
1. Click on the "First Name" field
2. Type "Robert"
3. Click on the "Last Name" field
4. Type "Taylor"
5. Click on the "Male" radio button
6. Leave "Mobile Number" field empty
7. Click the "Submit" button

**Expected Results:**
- Form does NOT submit
- Mobile Number field shows validation error
- No modal appears

### 3. Email Field Validation

**Seed:** `tests/seed.spec.ts`

**Pre-conditions:** Form is in fresh/blank state

#### 3.1 Valid Email Format

**Steps:**
1. Fill required fields:
   - First Name: "Jennifer"
   - Last Name: "Martin"
   - Gender: Female
   - Mobile: "4165551111"
2. Click on the "Email" field
3. Clear any existing content
4. Type "jennifer.martin@gmail.com"
5. Click the "Submit" button

**Expected Results:**
- Form submits successfully
- Email is displayed correctly in the success modal: jennifer.martin@gmail.com

#### 3.2 Invalid Email Format - Missing @

**Steps:**
1. Fill required fields:
   - First Name: "Kevin"
   - Last Name: "Anderson"
   - Gender: Male
   - Mobile: "6135552222"
2. Click on the "Email" field
3. Type "kevin.andersongmail.com"
4. Click the "Submit" button

**Expected Results:**
- Form shows email validation error (if implemented)
- If no client-side validation: form submits and displays the invalid email

#### 3.3 Invalid Email Format - Missing Domain

**Steps:**
1. Fill required fields:
   - First Name: "Lisa"
   - Last Name: "Johnson"
   - Gender: Female
   - Mobile: "7785553333"
2. Click on the "Email" field
3. Type "lisa.johnson@"
4. Click the "Submit" button

**Expected Results:**
- Form shows email validation error (if implemented)
- If no client-side validation: form submits and displays the invalid email

#### 3.4 Email with Special Characters

**Steps:**
1. Fill required fields:
   - First Name: "Patrick"
   - Last Name: "O'Brien"
   - Gender: Male
   - Mobile: "4165554444"
2. Click on the "Email" field
3. Type "patrick.obrien+test@email.co.ca"
4. Click the "Submit" button

**Expected Results:**
- Form submits successfully
- Email is correctly displayed: patrick.obrien+test@email.co.ca

#### 3.5 Empty Email Field (Optional Field)

**Steps:**
1. Fill required fields:
   - First Name: "Amanda"
   - Last Name: "White"
   - Gender: Female
   - Mobile: "6045555555"
2. Leave "Email" field empty
3. Click the "Submit" button

**Expected Results:**
- Form submits successfully
- Email row in modal is empty
- No validation error for email field

### 4. Mobile Number Validation

**Seed:** `tests/seed.spec.ts`

**Pre-conditions:** Form is in fresh/blank state

#### 4.1 Valid 10-Digit Canadian Mobile Number

**Steps:**
1. Fill required fields:
   - First Name: "Christopher"
   - Last Name: "Davis"
   - Gender: Male
2. Click on the "Mobile Number" field
3. Clear any existing content
4. Type "4165556789"
5. Click the "Submit" button

**Expected Results:**
- Form submits successfully
- Mobile number displays correctly: 4165556789

#### 4.2 Mobile Number with Less Than 10 Digits

**Steps:**
1. Fill required fields:
   - First Name: "Michelle"
   - Last Name: "Garcia"
   - Gender: Female
2. Click on the "Mobile Number" field
3. Type "416555" (only 6 digits)
4. Click the "Submit" button

**Expected Results:**
- Form shows validation error for mobile number
- Error message indicates 10 digits are required
- Form does not submit

#### 4.3 Mobile Number with More Than 10 Digits

**Steps:**
1. Fill required fields:
   - First Name: "Daniel"
   - Last Name: "Rodriguez"
   - Gender: Male
2. Click on the "Mobile Number" field
3. Type "41655567891234" (14 digits)
4. Click the "Submit" button

**Expected Results:**
- Field may limit input to 10 digits, OR
- Validation error appears for exceeding 10 digits
- Form behavior depends on implementation

#### 4.4 Mobile Number with Letters

**Steps:**
1. Fill required fields:
   - First Name: "Jessica"
   - Last Name: "Wilson"
   - Gender: Female
2. Click on the "Mobile Number" field
3. Type "416ABC5678"
4. Click the "Submit" button

**Expected Results:**
- Field may prevent non-numeric input, OR
- Validation error appears for invalid characters
- Form does not submit

#### 4.5 Mobile Number with Special Characters

**Steps:**
1. Fill required fields:
   - First Name: "Matthew"
   - Last Name: "Lee"
   - Gender: Male
2. Click on the "Mobile Number" field
3. Type "(416) 555-6789"
4. Click the "Submit" button

**Expected Results:**
- Field may strip special characters and accept only digits, OR
- Validation error appears
- Check if form accepts formatted phone numbers

### 5. Date of Birth Picker Testing

**Seed:** `tests/seed.spec.ts`

**Pre-conditions:** Form is in fresh/blank state

#### 5.1 Select Date Using Calendar

**Steps:**
1. Fill required fields:
   - First Name: "Nicole"
   - Last Name: "Martinez"
   - Gender: Female
   - Mobile: "7785558888"
2. Click on the "Date of Birth" field
3. Date picker calendar opens
4. Click on day "10" in the current month
5. Click the "Submit" button

**Expected Results:**
- Date field shows selected date
- Form submits successfully
- Modal displays selected date in format: 10 October,2025

#### 5.2 Select Date Using Month Dropdown

**Steps:**
1. Fill required fields:
   - First Name: "Andrew"
   - Last Name: "Hernandez"
   - Gender: Male
   - Mobile: "6135557777"
2. Click on the "Date of Birth" field
3. Click on the month dropdown
4. Select "January"
5. Click on day "25"
6. Click the "Submit" button

**Expected Results:**
- Date field updates to show: 25 Jan 2025
- Form submits successfully
- Modal displays: 25 January,2025

#### 5.3 Select Historical Date with Year Dropdown (Age 35)

**Steps:**
1. Fill required fields:
   - First Name: "Rachel"
   - Last Name: "Moore"
   - Gender: Female
   - Mobile: "4165553456"
2. Click on the "Date of Birth" field
3. Click on the year dropdown
4. Scroll and select "1990" (age 35)
5. Click on the month dropdown
6. Select "June"
7. Click on day "20"
8. Click the "Submit" button

**Expected Results:**
- Date field displays: 20 Jun 1990
- Form submits successfully
- Modal displays: 20 June,1990

#### 5.4 Select Date at Age Boundary (Age 25)

**Steps:**
1. Fill required fields:
   - First Name: "Brandon"
   - Last Name: "Clark"
   - Gender: Male
   - Mobile: "7785552345"
2. Click on the "Date of Birth" field
3. Click on the year dropdown
4. Select "2000" (age 25)
5. Click on the month dropdown
6. Select "December"
7. Click on day "31"
8. Click the "Submit" button

**Expected Results:**
- Date field displays: 31 Dec 2000
- Form submits successfully
- Modal displays: 31 December,2000

#### 5.5 Select Date at Age Boundary (Age 55)

**Steps:**
1. Fill required fields:
   - First Name: "Catherine"
   - Last Name: "Lewis"
   - Gender: Female
   - Mobile: "6045559876"
2. Click on the "Date of Birth" field
3. Click on the year dropdown
4. Select "1970" (age 55)
5. Click on the month dropdown
6. Select "February"
7. Click on day "14"
8. Click the "Submit" button

**Expected Results:**
- Date field displays: 14 Feb 1970
- Form submits successfully
- Modal displays: 14 February,1970

#### 5.6 Use Navigation Arrows for Date Selection

**Steps:**
1. Fill required fields:
   - First Name: "Steven"
   - Last Name: "Walker"
   - Gender: Male
   - Mobile: "4165558765"
2. Click on the "Date of Birth" field
3. Click the "Previous Month" arrow button 3 times
4. Click on day "5"
5. Click the "Submit" button

**Expected Results:**
- Date navigates backward through months
- Selected date is from 3 months prior (July 2025)
- Form submits with correct date: 05 July,2025

### 6. Subjects Field - Autocomplete Testing

**Seed:** `tests/seed.spec.ts`

**Pre-conditions:** Form is in fresh/blank state

#### 6.1 Select Single Subject

**Steps:**
1. Fill required fields:
   - First Name: "Laura"
   - Last Name: "Hall"
   - Gender: Female
   - Mobile: "6135551234"
2. Click on the "Subjects" field
3. Type "Ma"
4. Wait for autocomplete dropdown to appear
5. Click on "Maths" from the dropdown
6. Click the "Submit" button

**Expected Results:**
- "Maths" appears as a tag/chip in the Subjects field
- Form submits successfully
- Modal displays Subjects: Maths

#### 6.2 Select Multiple Subjects

**Steps:**
1. Fill required fields:
   - First Name: "Thomas"
   - Last Name: "Allen"
   - Gender: Male
   - Mobile: "7785554567"
2. Click on the "Subjects" field
3. Type "Eng"
4. Click on "English" from the dropdown
5. Type "Hi"
6. Click on "Hindi" from the dropdown
7. Type "Phy"
8. Click on "Physics" from the dropdown
9. Click the "Submit" button

**Expected Results:**
- All three subjects appear as tags in the Subjects field
- Form submits successfully
- Modal displays Subjects: English, Hindi, Physics

#### 6.3 Remove Selected Subject

**Steps:**
1. Fill required fields:
   - First Name: "Stephanie"
   - Last Name: "Young"
   - Gender: Female
   - Mobile: "4165557890"
2. Click on the "Subjects" field
3. Type "Ch"
4. Click on "Chemistry" from the dropdown
5. Type "Bio"
6. Click on "Biology" from the dropdown
7. Click the "X" or remove button on the "Chemistry" tag
8. Click the "Submit" button

**Expected Results:**
- Chemistry tag is removed from the field
- Only Biology remains
- Form submits successfully
- Modal displays Subjects: Biology

#### 6.4 Type Full Subject Name

**Steps:**
1. Fill required fields:
   - First Name: "James"
   - Last Name: "King"
   - Gender: Male
   - Mobile: "6045558901"
2. Click on the "Subjects" field
3. Type "Computer Science" (full name)
4. Press Enter or click from dropdown
5. Click the "Submit" button

**Expected Results:**
- Subject is added to the field
- Form submits successfully
- Modal displays the complete subject name

#### 6.5 Empty Subjects Field (Optional)

**Steps:**
1. Fill required fields:
   - First Name: "Rebecca"
   - Last Name: "Wright"
   - Gender: Female
   - Mobile: "7785556543"
2. Leave "Subjects" field empty
3. Click the "Submit" button

**Expected Results:**
- Form submits successfully
- Subjects row in modal is empty
- No validation error

### 7. Hobbies Checkbox Testing

**Seed:** `tests/seed.spec.ts`

**Pre-conditions:** Form is in fresh/blank state

#### 7.1 Select Single Hobby - Sports

**Steps:**
1. Fill required fields:
   - First Name: "Ryan"
   - Last Name: "Lopez"
   - Gender: Male
   - Mobile: "4165552109"
2. Click on the "Sports" checkbox
3. Click the "Submit" button

**Expected Results:**
- Sports checkbox is checked
- Form submits successfully
- Modal displays Hobbies: Sports

#### 7.2 Select Single Hobby - Reading

**Steps:**
1. Fill required fields:
   - First Name: "Diana"
   - Last Name: "Hill"
   - Gender: Female
   - Mobile: "6135553210"
2. Click on the "Reading" checkbox
3. Click the "Submit" button

**Expected Results:**
- Reading checkbox is checked
- Form submits successfully
- Modal displays Hobbies: Reading

#### 7.3 Select Single Hobby - Music

**Steps:**
1. Fill required fields:
   - First Name: "Eric"
   - Last Name: "Scott"
   - Gender: Male
   - Mobile: "7785554321"
2. Click on the "Music" checkbox
3. Click the "Submit" button

**Expected Results:**
- Music checkbox is checked
- Form submits successfully
- Modal displays Hobbies: Music

#### 7.4 Select Multiple Hobbies (All Three)

**Steps:**
1. Fill required fields:
   - First Name: "Melissa"
   - Last Name: "Green"
   - Gender: Female
   - Mobile: "4165555432"
2. Click on the "Sports" checkbox
3. Click on the "Reading" checkbox
4. Click on the "Music" checkbox
5. Click the "Submit" button

**Expected Results:**
- All three checkboxes are checked
- Form submits successfully
- Modal displays Hobbies: Sports, Reading, Music

#### 7.5 Select and Deselect Hobby

**Steps:**
1. Fill required fields:
   - First Name: "Brian"
   - Last Name: "Adams"
   - Gender: Male
   - Mobile: "6045556543"
2. Click on the "Sports" checkbox
3. Click on the "Music" checkbox
4. Click on the "Sports" checkbox again to deselect
5. Click the "Submit" button

**Expected Results:**
- Only Music checkbox remains checked
- Form submits successfully
- Modal displays Hobbies: Music

#### 7.6 No Hobbies Selected (Optional Field)

**Steps:**
1. Fill required fields:
   - First Name: "Angela"
   - Last Name: "Baker"
   - Gender: Female
   - Mobile: "7785557654"
2. Leave all hobby checkboxes unchecked
3. Click the "Submit" button

**Expected Results:**
- Form submits successfully
- Hobbies row in modal is empty
- No validation error

### 8. File Upload Testing

**Seed:** `tests/seed.spec.ts`

**Pre-conditions:** 
- Form is in fresh/blank state
- Test files exist in `data/` folder

#### 8.1 Upload Valid Image File (PNG)

**Steps:**
1. Fill required fields:
   - First Name: "Gregory"
   - Last Name: "Nelson"
   - Gender: Male
   - Mobile: "4165558765"
2. Click on the "Select picture" button
3. Browse and select file: `data/test-image.png`
4. Click Open/Select in file dialog
5. Click the "Submit" button

**Expected Results:**
- File name appears next to or replaces "Select picture" text
- Form submits successfully
- Modal displays Picture: test-image.png

#### 8.2 Upload Valid Image File (JPEG)

**Steps:**
1. Fill required fields:
   - First Name: "Kimberly"
   - Last Name: "Carter"
   - Gender: Female
   - Mobile: "6135559876"
2. Click on the "Select picture" button
3. Select file: `data/test-photo.jpg` (if available)
4. Click the "Submit" button

**Expected Results:**
- File name appears in the upload field
- Form submits successfully
- Modal displays the uploaded file name

#### 8.3 Upload Non-Image File

**Steps:**
1. Fill required fields:
   - First Name: "Joshua"
   - Last Name: "Mitchell"
   - Gender: Male
   - Mobile: "7785550987"
2. Click on the "Select picture" button
3. Attempt to select file: `data/test-document.pdf`
4. Click the "Submit" button

**Expected Results:**
- Check if file type validation exists
- If validation: Error message appears, file is rejected
- If no validation: PDF file is accepted and displayed in modal

#### 8.4 Cancel File Upload

**Steps:**
1. Fill required fields:
   - First Name: "Samantha"
   - Last Name: "Perez"
   - Gender: Female
   - Mobile: "4165551098"
2. Click on the "Select picture" button
3. File dialog opens
4. Click Cancel without selecting a file
5. Click the "Submit" button

**Expected Results:**
- No file is selected
- Form submits successfully
- Picture row in modal is empty

#### 8.5 No File Upload (Optional Field)

**Steps:**
1. Fill required fields:
   - First Name: "Justin"
   - Last Name: "Roberts"
   - Gender: Male
   - Mobile: "6045552109"
2. Do not click on "Select picture" button
3. Click the "Submit" button

**Expected Results:**
- Form submits successfully
- Picture row in modal is empty
- No validation error

### 9. Current Address Field Testing

**Seed:** `tests/seed.spec.ts`

**Pre-conditions:** Form is in fresh/blank state

#### 9.1 Valid Canadian Address - Single Line

**Steps:**
1. Fill required fields:
   - First Name: "Nathan"
   - Last Name: "Turner"
   - Gender: Male
   - Mobile: "7785553210"
2. Click on the "Current Address" field
3. Clear any existing content
4. Type "456 Queen Street West, Toronto, ON M5V 2A8"
5. Click the "Submit" button

**Expected Results:**
- Address appears in the text area
- Form submits successfully
- Modal displays Address: 456 Queen Street West, Toronto, ON M5V 2A8

#### 9.2 Valid Canadian Address - Multi-Line Format

**Steps:**
1. Fill required fields:
   - First Name: "Olivia"
   - Last Name: "Phillips"
   - Gender: Female
   - Mobile: "4165554321"
2. Click on the "Current Address" field
3. Type "789 Granville Street"
4. Press Enter
5. Type "Vancouver, BC"
6. Press Enter
7. Type "V6Z 1K3"
8. Click the "Submit" button

**Expected Results:**
- Multi-line address is preserved with line breaks
- Form submits successfully
- Modal displays the complete address with formatting

#### 9.3 Address with Special Characters

**Steps:**
1. Fill required fields:
   - First Name: "Ethan"
   - Last Name: "Campbell"
   - Gender: Male
   - Mobile: "6135555432"
2. Click on the "Current Address" field
3. Type "Unit #204, 567 Saint-Laurent Blvd, Montréal, QC H2Y 2Y6"
4. Click the "Submit" button

**Expected Results:**
- Special characters (#, accents) are accepted
- Form submits successfully
- Modal displays address with all special characters intact

#### 9.4 Very Long Address

**Steps:**
1. Fill required fields:
   - First Name: "Isabella"
   - Last Name: "Parker"
   - Gender: Female
   - Mobile: "7785556543"
2. Click on the "Current Address" field
3. Type "Apartment 3B, The Royal Connaught Building, 1234 Wellington Street North, Near the Civic Hospital, Ottawa, Ontario K1Y 2Z7, Canada"
4. Click the "Submit" button

**Expected Results:**
- Field accepts long text input
- Text may wrap within the field
- Form submits successfully
- Modal displays the complete address

#### 9.5 Empty Address Field (Optional)

**Steps:**
1. Fill required fields:
   - First Name: "Alexander"
   - Last Name: "Evans"
   - Gender: Male
   - Mobile: "4165557654"
2. Leave "Current Address" field empty
3. Click the "Submit" button

**Expected Results:**
- Form submits successfully
- Address row in modal is empty
- No validation error

### 10. State and City Dropdown Testing

**Seed:** `tests/seed.spec.ts`

**Pre-conditions:** Form is in fresh/blank state

#### 10.1 Select State: NCR and City: Delhi

**Steps:**
1. Fill required fields:
   - First Name: "Victoria"
   - Last Name: "Edwards"
   - Gender: Female
   - Mobile: "6045558765"
2. Click on the State dropdown arrow
3. Select "NCR" from the dropdown
4. Wait for City dropdown to become enabled
5. Click on the City dropdown arrow
6. Select "Delhi" from the dropdown
7. Click the "Submit" button

**Expected Results:**
- State shows: NCR
- City dropdown becomes enabled after state selection
- City shows: Delhi
- Form submits successfully
- Modal displays State and City: NCR Delhi

#### 10.2 Select State: NCR and City: Gurgaon

**Steps:**
1. Fill required fields:
   - First Name: "Benjamin"
   - Last Name: "Collins"
   - Gender: Male
   - Mobile: "7785559876"
2. Click on the State dropdown arrow
3. Select "NCR"
4. Click on the City dropdown arrow
5. Select "Gurgaon"
6. Click the "Submit" button

**Expected Results:**
- Form submits successfully
- Modal displays State and City: NCR Gurgaon

#### 10.3 Select State: NCR and City: Noida

**Steps:**
1. Fill required fields:
   - First Name: "Hannah"
   - Last Name: "Stewart"
   - Gender: Female
   - Mobile: "4165550987"
2. Click on the State dropdown arrow
3. Select "NCR"
4. Click on the City dropdown arrow
5. Select "Noida"
6. Click the "Submit" button

**Expected Results:**
- Form submits successfully
- Modal displays State and City: NCR Noida

#### 10.4 Select State: Uttar Pradesh and Available Cities

**Steps:**
1. Fill required fields:
   - First Name: "Lucas"
   - Last Name: "Morris"
   - Gender: Male
   - Mobile: "6135552109"
2. Click on the State dropdown arrow
3. Select "Uttar Pradesh"
4. Click on the City dropdown arrow
5. Verify available city options for Uttar Pradesh
6. Select the first available city
7. Click the "Submit" button

**Expected Results:**
- City dropdown updates with Uttar Pradesh-specific cities
- Form submits successfully
- Modal displays selected state and city combination

#### 10.5 Select State: Haryana and Available Cities

**Steps:**
1. Fill required fields:
   - First Name: "Sophia"
   - Last Name: "Rogers"
   - Gender: Female
   - Mobile: "7785553210"
2. Click on the State dropdown arrow
3. Select "Haryana"
4. Click on the City dropdown arrow
5. Select an available city
6. Click the "Submit" button

**Expected Results:**
- City dropdown shows Haryana-specific cities
- Form submits successfully
- Modal displays State and City correctly

#### 10.6 Select State: Rajasthan and Available Cities

**Steps:**
1. Fill required fields:
   - First Name: "Mason"
   - Last Name: "Reed"
   - Gender: Male
   - Mobile: "4165554321"
2. Click on the State dropdown arrow
3. Select "Rajasthan"
4. Click on the City dropdown arrow
5. Select an available city
6. Click the "Submit" button

**Expected Results:**
- City dropdown shows Rajasthan-specific cities
- Form submits successfully
- Modal displays State and City correctly

#### 10.7 Select State Without City (Optional Fields)

**Steps:**
1. Fill required fields:
   - First Name: "Emma"
   - Last Name: "Cook"
   - Gender: Female
   - Mobile: "6045555432"
2. Click on the State dropdown arrow
3. Select "NCR"
4. Do NOT select any city
5. Click the "Submit" button

**Expected Results:**
- Form submits successfully (both are optional)
- Modal shows State and City row with only state or empty

#### 10.8 Change State After Selecting City

**Steps:**
1. Fill required fields:
   - First Name: "William"
   - Last Name: "Morgan"
   - Gender: Male
   - Mobile: "7785556543"
2. Click on the State dropdown arrow
3. Select "NCR"
4. Click on the City dropdown arrow
5. Select "Delhi"
6. Click on the State dropdown arrow again
7. Select "Haryana"
8. Verify City field behavior
9. Select a new city for Haryana
10. Click the "Submit" button

**Expected Results:**
- City selection is cleared when state changes
- City dropdown updates with new state's cities
- Form submits with the final selections
- Modal displays the last selected state and city

#### 10.9 No State or City Selected (Optional Fields)

**Steps:**
1. Fill required fields:
   - First Name: "Ava"
   - Last Name: "Bell"
   - Gender: Female
   - Mobile: "4165557654"
2. Do not select any State or City
3. Click the "Submit" button

**Expected Results:**
- Form submits successfully
- State and City row in modal is empty
- No validation error

### 11. Form Interaction and UI Testing

**Seed:** `tests/seed.spec.ts`

**Pre-conditions:** Form is in fresh/blank state

#### 11.1 Tab Navigation Through Form Fields

**Steps:**
1. Click on the "First Name" field
2. Type "Jacob"
3. Press Tab key
4. Type "Murphy" (should be in Last Name field)
5. Press Tab key
6. Type "jacob.murphy@email.com" (should be in Email field)
7. Continue pressing Tab and filling fields in order

**Expected Results:**
- Tab key navigates to next field in logical order
- All fields are accessible via keyboard navigation
- Form maintains correct tab order: Name → Email → Gender → Mobile → Date → Subjects → Hobbies → Picture → Address → State → City → Submit

#### 11.2 Clear Single Field After Entry

**Steps:**
1. Click on the "First Name" field
2. Type "Charles"
3. Select all text (Ctrl+A)
4. Press Delete
5. Verify field is empty
6. Type "Richard"
7. Fill remaining required fields and submit

**Expected Results:**
- Field is successfully cleared
- New value can be entered
- Form submits with the new value

#### 11.3 Clear All Fields and Re-enter

**Steps:**
1. Fill all form fields with test data
2. Click on "First Name" field, clear content
3. Click on "Last Name" field, clear content
4. Clear all remaining fields
5. Re-fill with new data:
   - First Name: "Madison"
   - Last Name: "Cooper"
   - Gender: Female
   - Mobile: "6135558765"
6. Click Submit

**Expected Results:**
- All fields can be cleared individually
- New data can be entered in cleared fields
- Form submits with the new data only

#### 11.4 Modal Close Button Functionality

**Steps:**
1. Fill required fields and submit form successfully
2. Verify modal appears with success message
3. Click the "Close" button on the modal

**Expected Results:**
- Modal closes
- Form is displayed again
- Form may be reset to blank state or retain previous values (verify which)

#### 11.5 Form Responsiveness - Scroll Behavior

**Steps:**
1. Resize browser window to smaller size
2. Scroll down through the form
3. Fill required fields:
   - First Name: "Abigail"
   - Last Name: "Richardson"
   - Gender: Female
   - Mobile: "7785550987"
4. Scroll to bottom and click Submit

**Expected Results:**
- All fields remain accessible when scrolling
- Scroll behavior is smooth
- Submit button is reachable
- Form submits successfully

### 12. Edge Cases and Boundary Testing

**Seed:** `tests/seed.spec.ts`

**Pre-conditions:** Form is in fresh/blank state

#### 12.1 Maximum Length First Name

**Steps:**
1. Click on the "First Name" field
2. Type a very long name: "Alexanderthegreatestkingofmacedon"
3. Fill remaining required fields:
   - Last Name: "Smith"
   - Gender: Male
   - Mobile: "4165551234"
4. Click Submit

**Expected Results:**
- Field either limits input at maximum length OR accepts full input
- Form submits if no length restriction
- Modal displays the complete name or truncated version

#### 12.2 Special Characters in Name Fields

**Steps:**
1. Click on the "First Name" field
2. Type "Mary-Anne"
3. Click on the "Last Name" field
4. Type "O'Connor-Smith"
5. Fill remaining required fields:
   - Gender: Female
   - Mobile: "6135559876"
6. Click Submit

**Expected Results:**
- Hyphens and apostrophes are accepted in name fields
- Form submits successfully
- Modal displays: Mary-Anne O'Connor-Smith

#### 12.3 Numbers in Name Fields

**Steps:**
1. Click on the "First Name" field
2. Type "John123"
3. Click on the "Last Name" field
4. Type "Smith456"
5. Fill remaining required fields:
   - Gender: Male
   - Mobile: "7785552109"
6. Click Submit

**Expected Results:**
- Check if numeric characters are accepted or rejected
- If accepted: Form submits and displays names with numbers
- If rejected: Validation error appears

#### 12.4 Single Character Names

**Steps:**
1. Click on the "First Name" field
2. Type "A"
3. Click on the "Last Name" field
4. Type "B"
5. Fill remaining required fields:
   - Gender: Other
   - Mobile: "4165553210"
6. Click Submit

**Expected Results:**
- Single character names are accepted
- Form submits successfully
- Modal displays: A B

#### 12.5 Leading and Trailing Spaces in Fields

**Steps:**
1. Click on the "First Name" field
2. Type "  Jordan  " (with spaces before and after)
3. Click on the "Last Name" field
4. Type "  Peterson  " (with spaces)
5. Fill remaining required fields:
   - Gender: Male
   - Mobile: "6045554321"
6. Click Submit

**Expected Results:**
- Check if spaces are trimmed or retained
- Form submits successfully
- Modal displays names (verify if spaces are present or trimmed)

#### 12.6 Submit Form Multiple Times

**Steps:**
1. Fill required fields:
   - First Name: "Natalie"
   - Last Name: "Torres"
   - Gender: Female
   - Mobile: "7785555432"
2. Click Submit
3. Click Close on success modal
4. Click Submit button again (without changing data)

**Expected Results:**
- First submission: Success modal appears
- After closing modal: Verify form state
- Second submission: Either submits again or shows validation if fields were cleared

#### 12.7 Browser Refresh During Form Entry

**Steps:**
1. Fill required fields:
   - First Name: "Gabriel"
   - Last Name: "Ramirez"
   - Gender: Male
   - Mobile: "4165556543"
2. Fill optional field:
   - Email: "gabriel.ramirez@email.com"
3. Press F5 or click browser refresh
4. Verify form state after refresh

**Expected Results:**
- Form resets to blank state after refresh
- All entered data is lost
- No data persistence (unless implemented)

#### 12.8 Paste Content into Fields

**Steps:**
1. Copy text "Christopher" to clipboard
2. Click on the "First Name" field
3. Paste (Ctrl+V)
4. Copy text "Henderson" to clipboard
5. Click on the "Last Name" field
6. Paste content
7. Fill remaining required fields and submit

**Expected Results:**
- Paste functionality works in all text fields
- Pasted content appears correctly
- Form submits successfully

#### 12.9 Keyboard Shortcut - Enter Key Behavior

**Steps:**
1. Click on the "First Name" field
2. Type "Brandon"
3. Press Enter key
4. Verify behavior (does form submit or move to next field?)

**Expected Results:**
- Enter key should NOT submit the form from text input fields
- Should move to next field or have no effect
- Form should only submit when Submit button is clicked

#### 12.10 Select Date at Year Boundaries (1900 and 2100)

**Steps:**
1. Fill required fields:
   - First Name: "Eleanor"
   - Last Name: "Watson"
   - Gender: Female
   - Mobile: "6135557890"
2. Click on the "Date of Birth" field
3. Click year dropdown
4. Try to select year "1900" (earliest available)
5. Select a month and day
6. Click Submit
7. Repeat test with year "2100" (latest available)

**Expected Results:**
- Verify year range boundaries (1900-2100)
- Form accepts dates at boundary years
- Modal displays selected dates correctly

### 13. Data Integrity Testing

**Seed:** `tests/seed.spec.ts`

**Pre-conditions:** Form is in fresh/blank state

#### 13.1 Verify All Entered Data in Success Modal

**Steps:**
1. Fill ALL fields with specific test data:
   - First Name: "Charlotte"
   - Last Name: "Brooks"
   - Email: "charlotte.brooks@gmail.com"
   - Gender: Female
   - Mobile: "4165559999"
   - Date of Birth: 15 July 1988
   - Subjects: Maths, English, Physics
   - Hobbies: Sports, Reading
   - Picture: test-image.png
   - Current Address: "890 Bloor Street West, Toronto, ON M6G 1M1"
   - State: NCR
   - City: Delhi
2. Click Submit

**Expected Results:**
- Success modal appears with all fields correctly populated:
  - Student Name: Charlotte Brooks
  - Student Email: charlotte.brooks@gmail.com
  - Gender: Female
  - Mobile: 4165559999
  - Date of Birth: 15 July,1988
  - Subjects: Maths, English, Physics
  - Hobbies: Sports, Reading
  - Picture: test-image.png
  - Address: 890 Bloor Street West, Toronto, ON M6G 1M1
  - State and City: NCR Delhi
- No data is missing or corrupted

#### 13.2 Case Sensitivity in Text Fields

**Steps:**
1. Fill required fields:
   - First Name: "aLExAnDer" (mixed case)
   - Last Name: "sMITh" (mixed case)
   - Gender: Male
   - Mobile: "6045551111"
2. Click Submit

**Expected Results:**
- Form accepts mixed case input
- Modal displays exactly as entered: aLExAnDer sMITh
- No automatic case conversion occurs

#### 13.3 Unicode and Accented Characters

**Steps:**
1. Fill required fields:
   - First Name: "François"
   - Last Name: "Müller"
   - Gender: Male
   - Mobile: "7785552222"
2. Click on Email field
3. Type "françois.müller@email.com"
4. Click Submit

**Expected Results:**
- Unicode and accented characters are accepted
- Form submits successfully
- Modal displays characters correctly without corruption

### 14. Negative Testing Scenarios

**Seed:** `tests/seed.spec.ts`

**Pre-conditions:** Form is in fresh/blank state

#### 14.1 SQL Injection Attempt in Name Fields

**Steps:**
1. Click on the "First Name" field
2. Type "Robert'; DROP TABLE students;--"
3. Fill remaining required fields:
   - Last Name: "Johnson"
   - Gender: Male
   - Mobile: "4165553333"
4. Click Submit

**Expected Results:**
- Input is treated as plain text
- No SQL execution occurs
- Form either submits safely or rejects malicious input
- Modal displays the input as text

#### 14.2 XSS Attempt in Text Fields

**Steps:**
1. Click on the "First Name" field
2. Type "<script>alert('XSS')</script>"
3. Fill remaining required fields:
   - Last Name: "Test"
   - Gender: Female
   - Mobile: "6135554444"
4. Click Submit

**Expected Results:**
- Script tags are sanitized or escaped
- No JavaScript execution occurs
- No alert box appears
- Form handles input safely

#### 14.3 Very Large File Upload Attempt

**Steps:**
1. Fill required fields:
   - First Name: "David"
   - Last Name: "Anderson"
   - Gender: Male
   - Mobile: "7785555555"
2. Click "Select picture" button
3. Attempt to upload a file larger than 5MB (if available)
4. Click Submit

**Expected Results:**
- File size validation occurs
- Error message appears if file exceeds limit
- Form does not submit with oversized file
- Or file upload is rejected before submission

#### 14.4 Rapid Form Submission (Double Click)

**Steps:**
1. Fill required fields:
   - First Name: "Sophie"
   - Last Name: "White"
   - Gender: Female
   - Mobile: "4165556666"
2. Double-click the Submit button rapidly

**Expected Results:**
- Form submits only once
- Submit button is disabled after first click (prevents double submission)
- Only one success modal appears

#### 14.5 Form Submission with JavaScript Disabled

**Steps:**
1. Disable JavaScript in browser settings
2. Navigate to form page
3. Fill required fields
4. Attempt to click Submit

**Expected Results:**
- Form may not function properly without JavaScript
- Check if graceful degradation is implemented
- Error message may appear or form becomes non-functional

## Test Execution Guidelines

### General Testing Rules

1. **Always Click → Clear → Insert**: Before entering data in any field, click the field, clear existing content (Ctrl+A, Delete), then insert new data
2. **Follow Field Sequence**: Test fields in the order they appear on the form unless explicitly testing tab navigation
3. **Canadian Test Data**: Use only Canadian names, addresses, and phone numbers
4. **Age Range**: For date of birth, select ages between 25-55 years (years 1970-2000 based on current date October 28, 2025)
5. **File Uploads**: Always use files from the `data/` folder in the project root
6. **Dropdown Selection**: Always click the dropdown arrow first, then select the desired option
7. **Dependent Fields**: When selecting State, verify City dropdown becomes enabled and updates with correct options
8. **Multiple Selections**: For Subjects and Hobbies, select all applicable options as specified in each test case

### Pre-Execution Checklist

- [ ] Verify browser is launched and functional
- [ ] Navigate to https://demoqa.com/automation-practice-form
- [ ] Confirm form is fully loaded (all fields visible)
- [ ] Verify test data files exist in `data/` folder
- [ ] Ensure browser zoom is at 100%
- [ ] Clear any browser cache if needed

### Post-Execution Validation

After each successful submission:
- [ ] Verify modal appears with "Thanks for submitting the form" heading
- [ ] Confirm all entered data is displayed correctly in the modal table
- [ ] Check that required fields show their values
- [ ] Verify optional fields show values or remain empty as expected
- [ ] Confirm data formatting matches expected format (dates, phone numbers)
- [ ] Click "Close" button to dismiss modal

### Defect Reporting

When logging defects, include:
- Test scenario ID and title
- Steps to reproduce
- Expected result
- Actual result
- Screenshots of validation errors or unexpected behavior
- Browser version and operating system
- Timestamp of test execution

## Summary

This test plan covers comprehensive testing of the Student Registration Form including:
- **72 detailed test scenarios** across 14 major categories
- Required field validation (First Name, Last Name, Gender, Mobile)
- Optional field testing (Email, Subjects, Hobbies, Picture, Address, State/City)
- Data type validation (email format, phone number format)
- UI component testing (date picker, autocomplete, dropdowns, checkboxes, file upload)
- Edge cases (special characters, boundary values, maximum lengths)
- Negative testing (SQL injection, XSS, rapid submission)
- Data integrity verification

All test scenarios use Canadian test data and follow the specified action handling rules for consistent and reliable test execution.
