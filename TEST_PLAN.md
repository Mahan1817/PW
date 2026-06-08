# TEST PLAN

## Project Name

Playwright Automation Framework – SauceDemo UI & API Testing


# 1. Objective

The objective of this project is to validate the core functionality of the SauceDemo application through UI automation and validate REST API functionality using JSONPlaceholder APIs.

The framework is built using Playwright with TypeScript following the Page Object Model (POM) design pattern.


# 2. Scope

## In Scope

### UI Testing

* Login functionality
* Logout functionality
* Product inventory validation
* Add product to cart
* Remove product from cart
* Product details page
* Cart navigation
* Checkout process
* Form validation

### API Testing

* GET Requests
* POST Requests
* Response validation
* Status code validation
* Negative API validation


## Out of Scope

* Performance Testing
* Load Testing
* Security Testing
* Accessibility Testing
* Cross Browser Testing
* Mobile Application Testing


# 3. Test Environment

| Item            | Value                                |
| --------------- | ------------------------------------ |
| Automation Tool | Playwright                           |
| Language        | TypeScript                           |
| Test Runner     | Playwright Test                      |
| Design Pattern  | Page Object Model                    |
| Browser         | Chromium                             |
| Website         | https://www.saucedemo.com            |
| API             | https://jsonplaceholder.typicode.com |


# 4. Entry Criteria

* Application is accessible
* Test environment is available
* Test data is available
* Playwright dependencies are installed
* Test scripts are reviewed


# 5. Exit Criteria

* All planned test cases executed
* Critical defects reported
* Test execution completed
* HTML report generated
* Screenshots collected for failed tests


# 6. Assumptions

* SauceDemo application is available during execution
* Internet connection is stable
* Test credentials remain unchanged
* Public APIs are available

# 7. Risks

| Risk                    | Impact                 |
| ----------------------- | ---------------------- |
| Website downtime        | Test execution failure |
| API service unavailable | API test failure       |
| Network latency         | Slow execution         |
| Application changes     | Locator failures       |
| Browser updates         | Automation instability |


# 8. Test Data

## Valid User

Username:
standard_user

Password:
secret_sauce

## Invalid User

Username:
invalid_user

Password:
wrong_password


# 9. UI Test Cases

## TC01 - Valid Login

### Steps

1. Open application
2. Enter valid username
3. Enter valid password
4. Click Login

### Expected Result

User should navigate to Inventory page.


## TC02 - Invalid Login

### Steps

1. Open application
2. Enter invalid username
3. Enter invalid password
4. Click Login

### Expected Result

Error message should be displayed.


## TC03 - Empty Login Fields

### Steps

1. Open application
2. Leave username empty
3. Leave password empty
4. Click Login

### Expected Result

Validation error should be displayed.

## TC04 - Add Product To Cart

### Steps

1. Login successfully
2. Click Add To Cart

### Expected Result

Cart badge count should increase.


## TC05 - Remove Product From Cart

### Steps

1. Add product
2. Remove product

### Expected Result

Product should be removed from cart.

## TC06 - Open Product Details

### Steps

1. Login
2. Click product name

### Expected Result

Product detail page should open.


## TC07 - Logout

### Steps

1. Login
2. Open menu
3. Click Logout

### Expected Result

User should return to login page.


## TC08 - Complete Checkout

### Steps

1. Add product
2. Open cart
3. Click Checkout
4. Enter customer details
5. Complete purchase

### Expected Result

Order should complete successfully.


## TC09 - Checkout With Empty Form

### Steps

1. Add product
2. Open checkout page
3. Leave fields empty
4. Click Continue

### Expected Result

Validation error should be displayed.


# 10. API Test Cases

## TC10 - Get Posts

### Endpoint

GET /posts

### Expected Result

Status code should be 200.


## TC11 - Get Single Post

### Endpoint

GET /posts/1

### Expected Result

Status code should be 200.

Response should contain Post ID 1.


## TC12 - Create New Post

### Endpoint

POST /posts

### Expected Result

Status code should be 201.

New resource should be created.


## TC13 - Invalid Endpoint

### Endpoint

GET /invalid-url

### Expected Result

Status code should be 404.


# 11. Edge Cases

### Login

* Empty username
* Empty password
* Empty username and password
* Special characters
* Long input values

### Cart

* Remove item when cart is empty
* Checkout without products

### Checkout

* Empty First Name
* Empty Last Name
* Empty Postal Code

### API

* Invalid endpoint
* Invalid payload
* Unauthorized access


# 12. Deliverables

* Playwright Automation Framework
* Source Code Repository
* README.md
* TEST_PLAN.md
* HTML Execution Report
* Screenshots on Failure
* Trace Viewer Artifacts


# 13. Success Criteria

* All test scripts execute successfully
* Framework follows Page Object Model
* UI and API tests are automated
* HTML reports are generated
* Screenshots captured on failure
* Trace Viewer enabled for debugging
