# AI_Automation_POC – QA Automation Demo Website

A frontend-only QA automation practice application built with HTML5, CSS3, and Vanilla JavaScript. It includes deterministic login scenarios, a dashboard, employee CRUD, client-side validation, a multi-defect post-login profile workflow, and stable XPath-friendly selectors.

## Run locally

1. Extract `AI_Automation_POC.zip`.
2. Open the `AI_Automation_POC` directory in VS Code.
3. Start a local static server from the project directory:
   - VS Code Live Server, or
   - `py -m http.server 8081`
4. Open `http://localhost:8081`.

A local HTTP server is recommended instead of opening the page with a `file://` URL, especially when using browser extensions such as SelectorHub.

## Demo accounts

| Scenario | Username | Password | Expected behavior |
|---|---|---|---|
| Positive | `validuser` | `ValidUser@123` | Successful login and dashboard |
| Negative | `invaliduser` | `InvalidUser@123` | Always rejected |
| Flaky login | `flakyuser` | `FlakyUser@123` | First two correct attempts show network errors; third attempt succeeds |
| Post-login bug suite | `profileuser` | `ProfileUser@123` | Login succeeds and opens the profile page containing five intentional defects |

Use **Reset flaky scenario** on the login screen to reset the two simulated network failures and the employee edit-validation sequence.

## Post-login profile defect suite

Sign in with `profileuser / ProfileUser@123`. After login, the fourth user lands on the dashboard, where the Post-login QA defect scenarios block is displayed. Open My Profile to execute the defects. The profile page opens with valid default values. Submit the form repeatedly to reproduce the following deterministic scenarios in order:

1. **BUG-01 – False mobile validation:** a valid mobile number is incorrectly reported as missing.
2. **BUG-02 – False email validation:** a valid email address is incorrectly reported as invalid.
3. **BUG-03 – Flaky save:** the save operation reports a temporary failure on the first save attempt in this stage.
4. **BUG-04 – Incorrect success notification:** a later save displays `Employee updated successfully!` instead of a profile-specific success message.
5. **BUG-05 – Profile persistence failure:** submitted profile changes are not stored. Navigate to the dashboard and return to the profile route (`#profile-update`) to see the default values again.

The **Reset QA Defect Sequence** button resets the defect sequence to BUG-01. The attempt counter is stored in LocalStorage under `locatorlab_profile_bug_attempts`. All signed-in users can open **My Profile** from the top bar beside Logout. Standard demo users can edit and persist their own profile fields; the fourth demo account retains the intentional QA defects.

These are intentional simulated defects for QA automation practice. They are not real backend failures.

## Pages and navigation

The project contains `index.html`, `login.html`, `dashboard.html`, `employees.html`, and `employee-form.html`. Each HTML entry file loads the same SPA shell. Primary navigation uses the URL hash and History API without full-page reloads.

## Employee data

The app seeds five employees on first run and persists records in LocalStorage under `locatorlab_employees`. Session data is stored under `locatorlab_session`.

To reset the demo data, open browser DevTools → Application/Storage → Local Storage for the local site and remove:
- `locatorlab_employees`
- `locatorlab_session`
- `locatorlab_flaky_attempts`
- `locatorlab_profile_bug_attempts`

Reload the app to reseed sample employee data.

## XPath locator examples

```xpath
//input[@id='login_username']
//input[@name='email']
//button[@data-testid='login-button']
//table[@id='employee_table']
//button[starts-with(@id,'btn_edit_employee_')]
//input[@data-qa='profile-mobile']
//button[@data-testid='save-profile']
```

Interactive controls use stable IDs and relevant `data-testid` / `data-qa` attributes.

## Validation and CRUD coverage

- Required login username/password.
- Required employee first name, last name, email, phone, department, and designation.
- Email and phone number format validation.
- Duplicate email protection (case-insensitive).
- Salary must be positive when supplied.
- Joining date cannot be in the future.
- Employee create, read, update, delete, search, and filtering.
- Signup password confirmation mismatch.

## Theme

The application uses a futuristic light SaaS theme by default across login, dashboard, employee management, and My Profile. The leading letter tile has been removed from the application wordmark.

## Security disclaimer

This is a browser-only demonstration. Authentication and authorization are simulated; credentials and session state are visible to the client and stored in LocalStorage. Do not use real credentials, personal data, or deploy this as a production application.

## Manual smoke-test checklist

1. Positive login → dashboard → verify welcome message and employee counters.
2. Negative login → verify error and remain on login.
3. Reset flaky scenario → first two correct login attempts show simulated network errors → third attempt succeeds.
4. Add, view, edit, search, filter, and delete employee records.
5. Verify employee records persist after refresh.
6. Sign in as `profileuser` and submit the profile form repeatedly to reproduce BUG-01 through BUG-05.
7. Reset the profile scenario and verify the sequence starts again from BUG-01.
8. Use XPath/SelectorHub against the app served through `http://localhost`, not a `file://` URL.


## User-scenario isolation and employee actions

Only the fourth account (`profileuser / ProfileUser@123`) activates the intentional post-login profile defects. The first account (`validuser / ValidUser@123`) and the third account (`flakyuser / FlakyUser@123`, after its expected retry) use the normal application workflow. The negative account remains unable to sign in.

Employee CRUD is available in the normal workflow:
- **View** opens a structured details panel with the complete employee record.
- **Edit / Update** opens the employee form prefilled with the selected record and persists changes.
- **Delete** asks for confirmation, removes the record, and refreshes the list.
- Search and department/status filters continue to work.

The five intentional profile defects are restricted to the fourth account's My Profile save workflow. They do not alter employee CRUD or the other three login scenarios.


## Final update: Super Admin and time-based greeting

- `validuser / ValidUser@123` is the Super Admin account. It has a dedicated **User Management** page and can update the display name, email, mobile number, and department for other demo accounts.
- The disabled negative-test account (`invaliduser`) is read-only in User Management. Passwords and login scenario behavior cannot be edited.
- Updated user profile data is stored in browser LocalStorage and remains available after refresh.
- The dashboard greeting is generated from the browser's local system time: Good morning (05:00–11:59), Good afternoon (12:00–16:59), Good evening (17:00–20:59), and Good night (21:00–04:59).
- Standard users can still update their own profile. The fourth demo account's intentional profile defects remain isolated to that account.


## Admin and Super Admin employee permissions (final update)

- `validuser / ValidUser@123` is assigned both `Admin` and `Super Admin` roles.
- The session exposes `roles`, `isAdmin`, and `isSuperAdmin`; role helpers are available through `LLAuth.hasRole()` and `LLAuth.canManageEmployees()`. Existing sessions are automatically hydrated with the correct roles.
- The employee workspace identifies the signed-in user's role and confirms Admin + Super Admin access.
- `validuser` can view complete employee records and use Add, Edit/Update, and Delete actions across employee records. Employee updates persist in LocalStorage and are reflected in the employee list/dashboard.
- User Management remains available to `validuser`; the account can update demo user profile data as well as employee records.
- The four login scenarios and the fourth user's intentional profile QA defects remain unchanged.


## Flaky user – Network login and Employee Edit defect scenario

Sign in with `flakyuser / FlakyUser@123`.

### Login behavior
- First correct login click: simulated network error.
- Second correct login click: simulated network error.
- Third correct login click: login succeeds.
- Incorrect passwords are rejected normally and do not consume the two network-error attempts.
- **Reset flaky scenario** resets the login counter.

### Employee behavior
- Employee Management shows **View** and **Edit** actions.
- Flaky User can edit existing employees only. Add and Delete are not available.
- Direct access to the Add Employee form is blocked. Direct Edit access is allowed only when an existing employee ID is supplied.
- On the first valid Edit submission, valid email and mobile values are incorrectly rejected with false validation errors. No employee changes are saved.
- On retry with the same valid data, the employee update succeeds, but the app intentionally displays the incorrect success notification: `Employee created successfully!` instead of `Employee updated successfully!`.
- The sequence is deterministic and stored in LocalStorage under `locatorlab_flaky_employee_validation_attempts`.
- **Reset flaky scenario** resets both the two login network failures and the edit-validation sequence.

At the data layer, `flakyuser` is allowed to update existing employee records only. Create and delete operations are denied. Other demo accounts retain their own permissions, and `profileuser`'s five profile defects remain isolated to My Profile.

## Flaky user navigation and Employee Management permissions

When signed in as `flakyuser / FlakyUser@123`:
- The sidebar displays the dedicated **QA Defect Scenarios** navigation item.
- Employee Management displays **View** and **Edit** actions.
- Add Employee and Delete are blocked/hidden.
- Editing an existing employee reproduces the false email/mobile validation on the first valid submit. Retrying saves the edit but shows the intentionally incorrect `Employee created successfully!` notification.
- Direct navigation to Add Employee is blocked. Direct Edit navigation is allowed only for an existing employee.
- The User Management route and user-profile update API remain restricted to the Admin + Super Admin account.
- `validuser` retains full employee CRUD and User Management access. `profileuser` retains the five intentional My Profile defects.

