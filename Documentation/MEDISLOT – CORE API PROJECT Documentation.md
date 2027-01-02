# MEDISLOT -- CORE API PROJECT

# PHASE 1: DATABASE DESIGN AND IMPLEMENTATION

## 1. Phase Overview

The first phase of the MediSlot project involved designing and creating
the database using Microsoft SQL Server.

The database was designed to manage patient information, doctor
information, login credentials, appointments, consultations, and
prescriptions.

**Database Name:** MediSlotDB

**Technology Used:** Microsoft SQL Server

**Database Connectivity:** ADO.NET (will be implemented in the backend
phase)

**Implementation Approach:** Database-First

## 2. Database Design

A total of seven tables were created to manage the application's data.

The tables are:

-   Login
-   Patient
-   Doctor
-   Appointment
-   Consultation
-   Prescription
-   PrescriptionItems

Each table has a specific responsibility in the application.

## 3. Table Structure and Implementation

### 3.1 Login Table

**Purpose:**

The Login table stores the authentication details of both patients and
doctors. It also maintains their roles to identify the type of user
accessing the application.

**Columns:**

-   reg_id -- INT, Primary Key
-   username -- VARCHAR(100), NOT NULL, UNIQUE
-   password -- VARCHAR(255), NOT NULL
-   role -- VARCHAR(20), NOT NULL

**Implementation:**

The reg_id column acts as the primary key and uniquely identifies each
user.

The username column is unique to prevent multiple accounts from being
created with the same username.

The role column identifies whether the user is a Patient or Doctor.

The reg_id column is not configured as an IDENTITY column. Its value
will be generated through C# code during registration by retrieving the
maximum existing ID and adding 1.

Passwords will be stored as hashed values rather than plain text.

### 3.2 Patient Table

**Purpose:**

The Patient table stores the personal and contact information of
registered patients.

**Columns:**

-   patient_id -- INT, Primary Key
-   patient_name -- VARCHAR(100), NOT NULL
-   dob -- DATE, NOT NULL
-   gender -- VARCHAR(20), NOT NULL
-   phone -- VARCHAR(15), NOT NULL
-   email -- VARCHAR(100), NOT NULL, UNIQUE
-   address -- VARCHAR(250), NOT NULL

**Implementation:**

The patient_id column acts as both the primary key of the Patient table
and the identifier assigned to the patient in the Login table.

No additional ID column is created because the patient ID itself
identifies the corresponding login account.

This approach avoids maintaining separate identifiers for the same
patient.

### 3.3 Doctor Table

**Purpose:**

The Doctor table stores professional and contact information about
doctors available in the MediSlot application.

**Columns:**

-   doctor_id -- INT, Primary Key
-   doctor_name -- VARCHAR(100), NOT NULL
-   specialization -- VARCHAR(100), NOT NULL
-   qualification -- VARCHAR(100), NOT NULL
-   experience_years -- INT, NOT NULL
-   consultation_fee -- DECIMAL(10,2), NOT NULL
-   phone -- VARCHAR(15), NOT NULL
-   email -- VARCHAR(100), NOT NULL, UNIQUE

**Implementation:**

The doctor_id column acts as the primary key and also represents the
corresponding doctor's ID in the Login table.

Doctors will be added through the system operator or administrative
setup rather than public doctor registration.

This ensures that only authorized doctors are added to the system.

### 3.4 Appointment Table

**Purpose:**

The Appointment table manages appointment bookings between patients and
doctors.

**Columns:**

-   appointment_id -- INT, Primary Key, IDENTITY(1,1)
-   patient_id -- INT, NOT NULL
-   doctor_id -- INT, NOT NULL
-   appointment_date -- DATE, NOT NULL
-   appointment_time -- TIME, NOT NULL
-   reason -- VARCHAR(500), NOT NULL
-   status -- VARCHAR(30), NOT NULL

**Implementation:**

The appointment_id uniquely identifies every appointment and is
automatically generated using IDENTITY.

The patient_id and doctor_id columns identify the patient who booked the
appointment and the doctor with whom the appointment is scheduled.

The status column maintains the current appointment status.

The application will support the following appointment statuses:

-   Pending
-   Approved
-   Completed
-   Cancelled

### 3.5 Consultation Table

**Purpose:**

The Consultation table stores consultation details entered by doctors
after examining patients.

**Columns:**

-   consultation_id -- INT, Primary Key, IDENTITY(1,1)
-   appointment_id -- INT, NOT NULL
-   patient_id -- INT, NOT NULL
-   doctor_id -- INT, NOT NULL
-   symptoms -- VARCHAR(1000), NOT NULL
-   diagnosis -- VARCHAR(1000), NOT NULL
-   doctor_notes -- VARCHAR(2000)
-   consultation_date -- DATETIME, NOT NULL

**Implementation:**

The consultation_id uniquely identifies each consultation.

The appointment, patient, and doctor IDs are stored to identify the
appointment and the people involved in the consultation.

Symptoms, diagnosis, and doctor's notes are maintained to preserve
consultation history.

### 3.6 Prescription Table

**Purpose:**

The Prescription table stores prescription information provided by
doctors after consultations.

**Columns:**

-   prescription_id -- INT, Primary Key, IDENTITY(1,1)
-   consultation_id -- INT, NOT NULL
-   patient_id -- INT, NOT NULL
-   doctor_id -- INT, NOT NULL
-   prescription_date -- DATE, NOT NULL
-   remarks -- VARCHAR(1000)

**Implementation:**

The prescription_id uniquely identifies each prescription.

The consultation, patient, and doctor IDs identify the consultation
associated with the prescription and the people involved.

This structure allows patients to access their prescription history.

### 3.7 PrescriptionItems Table

**Purpose:**

The PrescriptionItems table stores individual medicine details belonging
to a prescription.

**Columns:**

-   item_id -- INT, Primary Key, IDENTITY(1,1)
-   prescription_id -- INT, NOT NULL
-   medicine_name -- VARCHAR(150), NOT NULL
-   dosage -- VARCHAR(100), NOT NULL
-   frequency -- VARCHAR(100), NOT NULL
-   duration -- VARCHAR(100), NOT NULL
-   instructions -- VARCHAR(500)

**Implementation:**

A single prescription can contain multiple medicines.

Instead of storing all medicine details in one column, each medicine is
stored as a separate record in PrescriptionItems.

The prescription_id identifies the prescription to which each medicine
belongs.

This structure supports multiple medicines under one prescription.

## 4. Primary Key and ID Management Strategy

One of the important database design decisions in this phase was to use
the Login table's registration ID as the primary key in the Patient and
Doctor tables.

The registration ID generation will be implemented in C#.

**Registration ID Generation Logic:**

1.  When a new patient or doctor registers, the application retrieves
    the maximum existing reg_id from the Login table.
2.  It adds 1 to the maximum ID.
3.  The generated ID is assigned to the new user's registration.
4.  If the user is a patient, the same ID is inserted into the Patient
    table as patient_id.
5.  If the user is a doctor, the same ID is inserted into the Doctor
    table as doctor_id.
6.  The login information is stored in the Login table.

**Example:**

Login Table:

  reg_id   username   role
  -------- ---------- ---------
  1        patient1   Patient
  2        doctor1    Doctor
  3        patient2   Patient

Patient Table:

  patient_id   patient_name
  ------------ --------------
  1            Arun
  3            Rahul

Doctor Table:

  doctor_id   doctor_name
  ----------- -------------
  2           Dr. Anjali

This approach avoids creating additional ID columns in the Patient and
Doctor tables.

The ID generation and insertion operations will be implemented using a
database transaction and appropriate locking to prevent duplicate IDs
during simultaneous registrations.

## 5. Database Relationships

No FOREIGN KEY constraints were created in this phase.

Instead, relationships between tables are maintained using common ID
values.

The logical relationships are:

-   Login.reg_id corresponds to Patient.patient_id for patient accounts.
-   Login.reg_id corresponds to Doctor.doctor_id for doctor accounts.
-   Appointment.patient_id identifies the patient.
-   Appointment.doctor_id identifies the doctor.
-   Consultation.appointment_id identifies the appointment.
-   Consultation.patient_id identifies the patient.
-   Consultation.doctor_id identifies the doctor.
-   Prescription.consultation_id identifies the consultation.
-   PrescriptionItems.prescription_id identifies the prescription.

These relationships will be handled through SQL queries and stored
procedures in the backend.

## 6. Constraints Used

The following constraints were used while creating the tables:

**PRIMARY KEY:**

Used to uniquely identify each record in a table.

**NOT NULL:**

Ensures that important columns cannot contain NULL values.

**UNIQUE:**

Prevents duplicate values in columns such as usernames and email
addresses.

**IDENTITY:**

Used only for automatically generating IDs in transaction-related tables
such as Appointment, Consultation, Prescription, and PrescriptionItems.

No FOREIGN KEY constraints were created, as the project follows an
application-managed relationship approach.

## 7. Why This Database Structure Was Chosen

The database was designed to keep different types of information
organized into separate tables.

The Login table handles authentication, while Patient and Doctor tables
maintain profile information.

Appointment, Consultation, and Prescription tables manage the healthcare
workflow.

PrescriptionItems was separated from Prescription to support multiple
medicines within a single prescription.

The shared registration ID approach avoids unnecessary duplicate ID
columns in the Patient and Doctor tables.

The database also follows a simple structure that can be accessed
through ADO.NET and stored procedures without requiring Entity
Framework.

## 8. Phase 1 Implementation Summary

The following tasks were successfully completed:

-   Created the MediSlotDB database in SQL Server Management Studio.
-   Created the Login table for user authentication.
-   Created the Patient table for patient profile management.
-   Created the Doctor table for doctor profile management.
-   Created the Appointment table for appointment booking.
-   Created the Consultation table for maintaining consultation history.
-   Created the Prescription table for prescription management.
-   Created the PrescriptionItems table for storing individual medicine
    details.
-   Implemented primary keys and required column constraints.
-   Verified the successful creation of all seven tables.

**Phase Status: COMPLETED**

------------------------------------------------------------------------

# PHASE 2: STORED PROCEDURE DEVELOPMENT

## 1. Phase Overview

The second phase of the MediSlot project involved developing stored
procedures in Microsoft SQL Server to perform database operations.

Stored procedures were created for user registration, login, patient
management, doctor management, appointment booking, consultation
management, and prescription management.

These stored procedures will be called from the ASP.NET Core Web API
using ADO.NET.

**Database Name:** MediSlotDB

**Technology Used:** Microsoft SQL Server

**Database Connectivity:** ADO.NET (to be implemented in the next phase)

**Total Stored Procedures Created:** 21

## 2. Stored Procedure Implementation

A total of 21 stored procedures were successfully created.

### 2.1 Login and Registration Procedures

#### 1. sp_GetMaxRegId

**Purpose:**

Retrieves the maximum registration ID available in the Login table.

**Implementation:**

Uses the SQL Server MAX() function to retrieve the greatest existing
registration ID. ISNULL() is used to return 0 when the table is empty.

The C# backend will retrieve this value using ExecuteScalar() and
increment it by 1 to generate the next registration ID.

#### 2. sp_PatientRegister

**Purpose:**

Registers a new patient by inserting login credentials and patient
profile information.

**Implementation:**

The procedure accepts registration details and patient information as
parameters.

It performs two INSERT operations:

1.  Inserts the login credentials into the Login table with the role set
    to Patient.
2.  Inserts the patient's personal information into the Patient table.

The same registration ID is used as reg_id in Login and patient_id in
Patient.

#### 3. sp_DoctorRegister

**Purpose:**

Registers a doctor by inserting login credentials and professional
information.

**Implementation:**

The procedure performs two INSERT operations:

1.  Inserts the doctor's login credentials into the Login table with the
    role set to Doctor.
2.  Inserts professional and contact information into the Doctor table.

The same registration ID is used as reg_id in Login and doctor_id in
Doctor.

Doctor registration will be handled through authorized system setup
rather than public registration.

#### 4. sp_Login

**Purpose:**

Validates user login credentials.

**Implementation:**

Accepts username and password as parameters and checks whether a
matching record exists in the Login table.

If the credentials match, the procedure returns the user's registration
ID and role.

The backend will use the returned information to identify the user and
determine whether the account belongs to a Patient or Doctor.

For this project implementation, passwords are stored and compared as
plain-text values.

### 2.2 Patient Management Procedures

#### 5. sp_GetPatientProfile

**Purpose:**

Retrieves the profile information of a particular patient.

**Implementation:**

Accepts patient_id as a parameter and retrieves the corresponding
patient record from the Patient table.

#### 6. sp_GetAllPatients

**Purpose:**

Retrieves all registered patient records.

**Implementation:**

Uses SELECT to retrieve patient information and ORDER BY to arrange the
results alphabetically by patient name.

### 2.3 Doctor Management Procedures

#### 7. sp_GetAllDoctors

**Purpose:**

Retrieves the details of all available doctors.

**Implementation:**

Retrieves doctor information from the Doctor table and displays the
records in alphabetical order.

This procedure will be used to display available doctors to patients.

#### 8. sp_GetDoctorById

**Purpose:**

Retrieves the details of a specific doctor.

**Implementation:**

Accepts doctor_id as a parameter and retrieves the matching record from
the Doctor table.

#### 9. sp_SearchDoctors

**Purpose:**

Allows patients to search for doctors based on specialization.

**Implementation:**

Uses the SQL LIKE operator with wildcard characters to retrieve doctors
whose specialization matches the search input.

This allows partial specialization searches instead of requiring an
exact match.

### 2.4 Appointment Management Procedures

#### 10. sp_BookAppointment

**Purpose:**

Allows patients to book appointments with doctors.

**Implementation:**

Accepts patient ID, doctor ID, appointment date, appointment time, and
reason as parameters.

Inserts a new record into the Appointment table.

The initial appointment status is automatically set to Pending.

The appointment_id is generated automatically using the IDENTITY
property.

#### 11. sp_GetPatientAppointments

**Purpose:**

Retrieves all appointments booked by a particular patient.

**Implementation:**

Uses INNER JOIN between Appointment and Doctor tables to retrieve
appointment details along with doctor name and specialization.

The results are filtered using patient_id and arranged by appointment
date.

#### 12. sp_GetDoctorAppointments

**Purpose:**

Retrieves all appointments assigned to a particular doctor.

**Implementation:**

Uses INNER JOIN between Appointment and Patient tables to retrieve
appointment information along with patient details.

The results are filtered using doctor_id.

#### 13. sp_UpdateAppointmentStatus

**Purpose:**

Updates the status of an existing appointment.

**Implementation:**

Accepts appointment_id and status as parameters.

Uses the UPDATE statement to modify the appointment status.

The application will validate the permitted status values and verify the
doctor's authorization before allowing an update.

#### 14. sp_GetAppointmentById

**Purpose:**

Retrieves the details of a particular appointment.

**Implementation:**

Accepts appointment_id as a parameter and retrieves the corresponding
appointment record.

### 2.5 Consultation Management Procedures

#### 15. sp_AddConsultation

**Purpose:**

Stores consultation details entered by a doctor after examining a
patient.

**Implementation:**

Accepts appointment ID, patient ID, doctor ID, symptoms, diagnosis,
doctor's notes, and consultation date as parameters.

Inserts the consultation information into the Consultation table.

The consultation_id is generated automatically using IDENTITY.

#### 16. sp_GetPatientConsultations

**Purpose:**

Retrieves the consultation history of a particular patient.

**Implementation:**

Uses INNER JOIN between Consultation and Doctor tables to retrieve
consultation information along with doctor details.

The results are filtered using patient_id.

#### 17. sp_GetDoctorConsultations

**Purpose:**

Retrieves the consultation records handled by a particular doctor.

**Implementation:**

Uses INNER JOIN between Consultation and Patient tables to retrieve
consultation information along with patient names.

The results are filtered using doctor_id.

### 2.6 Prescription Management Procedures

#### 18. sp_CreatePrescription

**Purpose:**

Creates a new prescription associated with a consultation.

**Implementation:**

Accepts consultation ID, patient ID, doctor ID, prescription date, and
remarks as parameters.

Inserts the prescription information into the Prescription table.

Uses SCOPE_IDENTITY() to retrieve and return the newly generated
prescription_id.

This ID is required when adding individual medicine details.

#### 19. sp_AddPrescriptionItem

**Purpose:**

Adds individual medicine details to an existing prescription.

**Implementation:**

Accepts prescription ID, medicine name, dosage, frequency, duration, and
instructions as parameters.

Inserts each medicine as a separate record in the PrescriptionItems
table.

This allows multiple medicines to be associated with one prescription.

#### 20. sp_GetPatientPrescriptions

**Purpose:**

Retrieves the prescription history of a particular patient.

**Implementation:**

Uses INNER JOIN between Prescription, Doctor, and PrescriptionItems
tables to retrieve prescription information, doctor details, and
individual medicine details.

The results are filtered using patient_id.

#### 21. sp_GetPrescriptionById

**Purpose:**

Retrieves the complete details of a particular prescription.

**Implementation:**

Uses LEFT JOIN between Prescription and PrescriptionItems tables.

This allows the prescription information to be retrieved even if
individual medicine records have not yet been added.

The results are filtered using prescription_id.

## 3. Registration ID Generation Strategy

The project uses a shared registration ID approach for both Patient and
Doctor accounts.

The registration ID is generated through C# code rather than SQL Server
IDENTITY.

**Implementation Flow:**

1.  The application retrieves the maximum reg_id from the Login table
    using sp_GetMaxRegId.
2.  The backend increments the retrieved value by 1.
3.  The generated ID is passed to the appropriate registration stored
    procedure.
4.  The registration procedure inserts the login details into Login.
5.  The same ID is inserted into the corresponding Patient or Doctor
    table.

For data consistency, the C# backend will manage ID generation and both
INSERT operations inside a database transaction.

This approach prevents a partially completed registration and allows the
same ID to identify the user across the Login and profile tables.

## 4. SQL Operations Used

The following SQL operations were used while developing the stored
procedures:

-   SELECT -- Retrieves records from database tables.
-   INSERT -- Adds new records.
-   UPDATE -- Modifies existing records.
-   MAX() -- Retrieves the greatest registration ID.
-   ISNULL() -- Handles empty table results.
-   INNER JOIN -- Combines related records from multiple tables.
-   LEFT JOIN -- Retrieves records even when matching child records are
    unavailable.
-   LIKE -- Performs partial text searches.
-   ORDER BY -- Sorts retrieved records.
-   SCOPE_IDENTITY() -- Retrieves the last generated identity value
    within the current scope.

## 5. Why Stored Procedures Were Used

Stored procedures were used to keep database operations separate from
the application code.

Instead of writing SQL queries directly inside API controllers, the
backend will execute predefined stored procedures.

This approach provides:

-   Better organization of database operations.
-   Reusability of SQL queries.
-   Separation between application logic and database operations.
-   Easier maintenance of database queries.
-   Simplified integration with ADO.NET.

## 6. Implementation Approach

The project follows a simple ADO.NET-based database access approach.

Stored procedures will be executed from the C# DBclss using:

-   SqlConnection -- Establishes a connection with SQL Server.
-   SqlCommand -- Executes stored procedures.
-   CommandType.StoredProcedure -- Specifies that the command is a
    stored procedure.
-   SqlParameter -- Passes values to stored procedures.
-   ExecuteNonQuery() -- Executes INSERT and UPDATE operations.
-   ExecuteScalar() -- Retrieves a single value.
-   SqlDataReader -- Reads records returned by SELECT queries.

No Entity Framework or complex repository architecture is used.

## 7. Phase 2 Implementation Summary

The following tasks were successfully completed:

-   Created 21 stored procedures in MediSlotDB.
-   Implemented patient registration.
-   Implemented doctor registration.
-   Implemented login credential validation.
-   Implemented registration ID retrieval.
-   Implemented patient profile retrieval.
-   Implemented doctor listing and specialization-based searching.
-   Implemented appointment booking and status management.
-   Implemented patient and doctor appointment retrieval.
-   Implemented consultation creation and history retrieval.
-   Implemented prescription creation.
-   Implemented medicine insertion and prescription retrieval.
-   Verified that all 21 stored procedures appeared in SQL Server
    Management Studio.

------------------------------------------------------------------------

# PHASE 3: ASP.NET CORE WEB API SETUP AND IMPLEMENTATION

## 1. Phase Overview

The third phase involved creating the ASP.NET Core Web API project and
connecting it to the MediSlotDB database.

The API was developed using C# and ADO.NET. Database operations were
implemented through the DBclss class, which executes the stored
procedures created during Phase 2.

The main objective was to establish communication between the SQL Server
database and the application through RESTful API endpoints.

**Project Name:** MediSlotCoreAPI

**Framework:** ASP.NET Core Web API (.NET 8.0)

**IDE:** Visual Studio 2022

**Database:** SQL Server -- MediSlotDB

**Database Connectivity:** ADO.NET

**SQL Client Library:** System.Data.SqlClient

## 2. Project Configuration

An ASP.NET Core Web API project was created using Visual Studio 2022.

The following configurations were selected:

-   Framework: .NET 8.0
-   Configure for HTTPS: Unchecked
-   OpenAPI Support: Enabled
-   Use Controllers: Enabled

Swagger was configured for testing and documenting API endpoints.

## 3. Project Structure

The following folders and files were created:

### Controllers

-   AuthController.cs
-   PatientController.cs
-   DoctorController.cs

### Models

-   DBclss.cs
-   Loginclss.cs
-   Patientclss.cs
-   Doctorclss.cs

### DTOs

-   PatientRegisterDTO.cs
-   DoctorRegisterDTO.cs
-   LoginDTO.cs

### Other Files

-   Program.cs

## 4. Database Connectivity

The System.Data.SqlClient namespace was used to establish database
connectivity.

A DBclss class was created inside the Models folder.

The SQL Server connection string was maintained directly inside
DBclss.cs.

The connection was established using SqlConnection.

ADO.NET was used instead of Entity Framework to execute stored
procedures and retrieve database records.

## 5. Program.cs Configuration

Program.cs was configured with the following services:

-   AddControllers() -- Enables controller-based API development.
-   AddCors() -- Configures Cross-Origin Resource Sharing.
-   AddAuthorization() -- Enables authorization middleware.
-   AddEndpointsApiExplorer() -- Enables API endpoint discovery.
-   AddSwaggerGen() -- Enables Swagger documentation.

CORS was configured to allow requests from the Angular development
server running at http://localhost:4200.

## 6. DTO Implementation

Data Transfer Objects were created to receive information from the
frontend.

### PatientRegisterDTO

Contains patient login credentials and personal information.

### DoctorRegisterDTO

Contains doctor login credentials and professional information.

### LoginDTO

Contains username and password for authentication.

DTOs were used to transfer only the required information between the
frontend and backend.

## 7. Registration ID Generation

A shared registration ID approach was implemented for patient and doctor
registration.

The ID generation process was handled in C#.

The backend executes sp_GetMaxRegId to retrieve the maximum registration
ID and increments it by 1.

The generated ID is then passed to the appropriate registration stored
procedure.

The same ID is inserted into the Login table and the corresponding
Patient or Doctor table.

A SQL transaction was used to manage ID generation and registration
insertion.

This ensures that the registration ID and profile information are
inserted as part of the same database transaction.

## 8. Patient Registration Implementation

The InsertPatientDB() method was created inside DBclss.cs.

It executes the following stored procedures:

-   sp_GetMaxRegId
-   sp_PatientRegister

The registration process involves:

1.  Opening the SQL Server connection.
2.  Beginning a transaction.
3.  Retrieving the maximum registration ID.
4.  Generating the next registration ID.
5.  Passing patient details to sp_PatientRegister.
6.  Executing the stored procedure.
7.  Committing the transaction after successful insertion.

An API endpoint was created in AuthController to receive patient
registration requests.

**Endpoint:** POST /Auth/PatientRegister

## 9. Doctor Registration Implementation

The InsertDoctorDB() method was created inside DBclss.cs.

It executes:

-   sp_GetMaxRegId
-   sp_DoctorRegister

The same registration ID generation and transaction approach used for
patient registration was implemented for doctors.

An API endpoint was created to handle doctor registration.

**Endpoint:** POST /Auth/DoctorRegister

## 10. Login Implementation

A Loginclss model was created to hold the login information returned by
the database.

The LoginDB() method was implemented inside DBclss.cs.

It executes sp_Login using username and password as parameters.

SqlDataReader was used to retrieve:

-   reg_id
-   username
-   role

An API endpoint was created in AuthController.

**Endpoint:** POST /Auth/Login

The API returns the user's registration ID, username, role and login
status when the credentials are valid.

## 11. Patient Profile Retrieval

A Patientclss model was created to represent patient profile
information.

The SelectPatientDB() method was implemented to execute
sp_GetPatientProfile.

SqlDataReader was used to retrieve the patient's profile information.

A GET endpoint was created inside PatientController.

**Endpoint:** GET /Patient/GetProfile/{id}

The endpoint retrieves patient details using the patient registration
ID.

## 12. Doctor Profile Retrieval

A Doctorclss model was created to represent doctor information.

The SelectDoctorDB() method was implemented to execute sp_GetDoctorById.

SqlDataReader was used to retrieve doctor profile details.

A GET endpoint was created inside DoctorController.

**Endpoint:** GET /Doctor/GetProfile/{id}

The endpoint retrieves doctor information using the doctor ID.

## 13. API Testing

Swagger was used to test the implemented API endpoints.

The following operations were successfully tested:

-   Patient registration.
-   Doctor registration.
-   Patient login.
-   Doctor login.
-   Invalid login credentials.
-   Patient profile retrieval.
-   Doctor profile retrieval.

The registration operations were verified in SQL Server Management
Studio to confirm that records were inserted into the correct tables
with matching registration IDs.

All implemented API operations were tested successfully using Swagger.

## 14. Technologies and Programming Concepts Used

-   ASP.NET Core Web API
-   C#
-   ADO.NET
-   System.Data.SqlClient
-   SqlConnection
-   SqlCommand
-   SqlDataReader
-   SqlTransaction
-   Stored Procedures
-   REST API
-   DTOs
-   Swagger/OpenAPI
-   CORS

## 15. Why This Implementation Approach Was Chosen

The project follows a simple controller and DBclss structure.

Controllers receive HTTP requests and return API responses, while DBclss
handles database connectivity and stored procedure execution.

ADO.NET was chosen to provide direct interaction with SQL Server.

Stored procedures were used to separate SQL database operations from C#
application logic.

This approach keeps the implementation straightforward and makes it
easier to understand, test and maintain.

## 16. Phase 3 Implementation Summary

The following tasks were completed:

-   Created the ASP.NET Core Web API project using .NET 8.0.
-   Installed System.Data.SqlClient.
-   Configured Program.cs.
-   Configured CORS for Angular integration.
-   Created Controllers, Models and DTOs folders.
-   Implemented DBclss with SQL Server connectivity.
-   Implemented patient registration.
-   Implemented doctor registration.
-   Implemented registration ID generation using C#.
-   Implemented login functionality.
-   Implemented patient profile retrieval.
-   Implemented doctor profile retrieval.
-   Created the required API endpoints.
-   Tested all implemented APIs successfully using Swagger.




------------------------------------------------------------------------



# PHASE 4: JWT AUTHENTICATION AND AUTHORIZATION

## 1. Phase Overview

The fourth phase of the MediSlot project involved implementing JSON Web
Token (JWT) authentication and role-based authorization in the ASP.NET
Core Web API.

JWT was implemented to authenticate users after login and control access
to API endpoints based on their roles.

The implementation followed the same simple JWT approach used in the
Fincore Core API project.

**Framework:** ASP.NET Core Web API (.NET 8.0)\
**Authentication:** JWT Bearer Authentication\
**Authorization:** Role-Based Authorization\
**API Testing:** Swagger

## 2. JWT Package Installation

The `Microsoft.AspNetCore.Authentication.JwtBearer` NuGet package was
installed to enable JWT Bearer authentication in the ASP.NET Core Web
API.

The following namespaces were used:

-   `Microsoft.AspNetCore.Authentication.JwtBearer`
-   `Microsoft.IdentityModel.Tokens`
-   `Microsoft.OpenApi.Models`
-   `System.Text`
-   `System.Security.Claims`
-   `System.IdentityModel.Tokens.Jwt`

## 3. JWT Configuration in appsettings.json

JWT settings were added to `appsettings.json`.

The configuration contains:

-   **ValidAudience:** Identifies the intended recipient of the token.
-   **ValidIssuer:** Identifies the application that issues the token.
-   **Secret:** Secret key used to sign and validate the JWT.
-   **TokenValidityInMinutes:** Defines the token's validity period.

The same issuer, audience, and secret values are used during token
generation and token validation.

## 4. Program.cs Configuration

JWT authentication was configured in `Program.cs` using
`AddAuthentication()` and `AddJwtBearer()`.

The token validation parameters were configured to validate:

-   Issuer
-   Audience
-   Token lifetime
-   Signing key

`ClockSkew` was set to zero so that the configured token expiry time is
applied without an additional clock-skew allowance.

Authorization services were registered using `AddAuthorization()`.

The middleware was configured in the following order:

1.  `UseCors()`
2.  `UseAuthentication()`
3.  `UseAuthorization()`
4.  `MapControllers()`

Authentication middleware identifies the user from the supplied JWT.
Authorization middleware checks whether the authenticated user is
allowed to access the requested endpoint.

## 5. Swagger Bearer Authorization

Swagger was configured with a Bearer security definition.

This allows a JWT token to be entered through Swagger's Authorize option
and automatically included in requests to protected endpoints.

The Swagger API title was configured as **MediSlot Core API**.

This made it possible to test authenticated and role-restricted API
endpoints directly through Swagger.

## 6. TokenResponseDTO Implementation

A `TokenResponseDTO` class was created inside the DTOs folder.

It contains:

-   `token` -- The generated JWT.
-   `reg_id` -- The user's registration ID.
-   `role` -- The user's role, either Patient or Doctor.

MediSlot uses `reg_id` as the user identifier because the Login table
does not contain a separate `login_id` column.

## 7. JWT Token Generation During Login

The existing login implementation was updated to generate a JWT after
successful credential validation.

The login process works as follows:

1.  The API receives the username and password through `LoginDTO`.
2.  `DBclss` calls the existing `sp_Login` stored procedure.
3.  The matching login record is retrieved from the Login table.
4.  If a matching user is returned, the API creates the JWT claims.
5.  The `CreateToken()` method generates a signed JWT.
6.  The API returns the token, registration ID, and role through
    `TokenResponseDTO`.
7.  If the login details are invalid, the API returns an Unauthorized
    response.

The existing `sp_Login` stored procedure was not modified during this
phase.

## 8. JWT Claims

The following claims were added to the token:

  Claim            Value / Purpose
  ---------------- ---------------------------------
  NameIdentifier   User's registration ID
  reg_id           User's registration ID
  Role             Patient or Doctor
  jti              Unique identifier for the token

The role claim is used by ASP.NET Core role-based authorization.

## 9. CreateToken() Method

A `CreateToken()` method was added inside `AuthController`.

The method:

1.  Reads the JWT secret from configuration.
2.  Creates a symmetric signing key.
3.  Reads the token validity period.
4.  Sets the issuer and audience.
5.  Sets the token expiry time.
6.  Adds the supplied claims.
7.  Signs the token using the HMAC SHA-256 algorithm.
8.  Returns the generated JWT.

The generated token is converted into a string using
`JwtSecurityTokenHandler`.

## 10. Role-Based Authorization

Authorization was added to the Patient and Doctor controllers using the
`[Authorize]` attribute.

The Patient controller uses:

`[Authorize(Roles = "Patient")]`

The Doctor controller uses:

`[Authorize(Roles = "Doctor")]`

This restricts the controllers to authenticated users whose JWT role
claim matches the required role.

A request without a valid token is rejected. An authenticated user with
the wrong role receives a Forbidden response.

The current implementation checks the user's role at controller level.
It does not yet perform additional record-ownership checks to ensure
that a user can access only their own profile or records.

## 11. API Testing

JWT authentication and authorization were tested successfully using
Swagger.

The following operations were verified:

1.  Patient login and JWT generation.
2.  Doctor login and JWT generation.
3.  Copying the generated token into Swagger's Authorize option.
4.  Accessing the Patient endpoint using a Patient token.
5.  Accessing the Doctor endpoint using a Doctor token.
6.  Rejection of requests without a valid token.
7.  Rejection of requests when a user with the wrong role accesses a
    protected controller.

All JWT tests were completed successfully.

## 12. Why JWT Was Used

JWT provides a token-based authentication mechanism for the API.

After successful login, the server generates a token containing the
user's identity and role. The client can send this token with subsequent
API requests.

The API validates the token and uses its claims to determine whether the
user is authenticated and whether their role is permitted to access the
requested endpoint.

Role-based authorization helps separate Patient and Doctor access.

## 13. Phase 4 Implementation Summary

The following tasks were successfully completed:

1.  Installed the JWT Bearer authentication package.
2.  Added JWT settings to `appsettings.json`.
3.  Configured JWT authentication in `Program.cs`.
4.  Configured token validation parameters.
5.  Configured Swagger Bearer authorization.
6.  Created `TokenResponseDTO`.
7.  Updated the login API to generate JWT tokens.
8.  Implemented the `CreateToken()` method.
9.  Added user registration ID and role claims.
10. Added Patient role authorization.
11. Added Doctor role authorization.
12. Tested patient and doctor login using JWT.
13. Verified authorized, unauthorized, and wrong-role API access through
    Swagger.


----------------------------------------------------------------------------------------------------------------



## Phase 5: Doctor Management

**Status:** Completed\
**Backend:** ASP.NET Core Web API (.NET 8)\
**Database:** Microsoft SQL Server (`MediSlotDB`)\
**Data access:** ADO.NET with `System.Data.SqlClient`\
**Database approach:** Database-First with stored procedures

------------------------------------------------------------------------

## 1. Objective

Phase 5 implemented doctor directory functionality in the MediSlot API.
Authenticated users can retrieve the list of registered doctors,
retrieve a doctor by ID, and search doctors by specialization.

## 2. Existing Database Objects Reused

No new tables or stored procedures were created in this phase. The
following Phase 2 stored procedures were reused:

  Stored procedure     Purpose
  -------------------- ----------------------------------------
  `sp_GetAllDoctors`   Retrieves all registered doctors
  `sp_GetDoctorById`   Retrieves a doctor using the doctor ID
  `sp_SearchDoctors`   Searches doctors by specialization

The existing `Doctorclss` model and `SelectDoctorDB(int id)` method from
Phase 3 were also reused.

## 3. DBclss Implementation

Two methods were added to `DBclss.cs`.

### 3.1 `SelectAllDoctorsDB()`

-   Creates a `List<Doctorclss>`.
-   Executes `sp_GetAllDoctors` as a stored procedure.
-   Reads returned records using `SqlDataReader`.
-   Maps doctor fields into `Doctorclss` objects.
-   Adds each object to the list and returns the list.

### 3.2 `SearchDoctorsDB(string specialization)`

-   Creates a `List<Doctorclss>`.
-   Executes `sp_SearchDoctors` as a stored procedure.
-   Passes the specialization through the `@specialization` parameter.
-   Reads matching records and maps them into `Doctorclss` objects.
-   Returns the resulting list.

### 3.3 Existing `SelectDoctorDB(int id)`

The existing method from Phase 3 was reused to retrieve a doctor by ID
through `sp_GetDoctorById`. No duplicate method or stored procedure was
necessary.

## 4. DoctorController Implementation

The following API endpoints were added:

  ------------------------------------------------------------------------------------------
  HTTP method             Route                                      Purpose
  ----------------------- ------------------------------------------ -----------------------
  GET                     `/Doctor/GetAllDoctors`                    Retrieves all doctors

  GET                     `/Doctor/GetDoctorById/{id}`               Retrieves a doctor by
                                                                     ID

  GET                     `/Doctor/SearchDoctors/{specialization}`   Searches doctors by
                                                                     specialization
  ------------------------------------------------------------------------------------------

The existing `/Doctor/GetProfile/{id}` endpoint was retained.

### Authorization update

The controller-level authorization was changed from:

`[Authorize(Roles = "Doctor")]`

to:

`[Authorize]`

This allows authenticated Patient and Doctor users to access the doctor
directory. A valid JWT token is still required.

## 5. Testing and Verification

All Phase 5 tests were completed successfully in Swagger.

  Test                                          Result
  --------------------------------------------- ----------------------
  Retrieve all doctors                          Passed
  Retrieve doctor by ID                         Passed
  Search doctors by specialization              Passed
  Access doctor directory using Patient token   Passed
  Access doctor directory using Doctor token    Passed
  Access without a token                        Rejected as expected

## 6. Phase 5 Outcome

Doctor directory functionality is implemented and verified. Patients and
doctors can access the doctor listing, individual doctor details, and
specialization search using authenticated API requests.

No database schema changes or stored procedure modifications were
required in this phase.

--------------------------------------------------------------------------------------------------------------------



## Phase 6: Patient Management

**Status:** Completed\
**Backend:** ASP.NET Core Web API (.NET 8)\
**Database:** Microsoft SQL Server (`MediSlotDB`)\
**Data access:** ADO.NET with `System.Data.SqlClient`\
**Database approach:** Database-First with stored procedures

------------------------------------------------------------------------

## 1. Objective

Phase 6 implemented patient management functionality in the MediSlot
API:

-   Retrieve an individual patient's profile.
-   Retrieve the list of registered patients.

## 2. Existing Database Objects Reused

No new tables or stored procedures were created in this phase. The
following Phase 2 stored procedures were reused:

  Stored procedure         Purpose
  ------------------------ ------------------------------------------
  `sp_GetPatientProfile`   Retrieves a patient using the patient ID
  `sp_GetAllPatients`      Retrieves all registered patients

The existing `Patientclss` model and `SelectPatientDB(int id)` method
from Phase 3 were reused.

## 3. DBclss Implementation

The following method was added to `DBclss.cs`.

### `SelectAllPatientsDB()`

-   Creates a `List<Patientclss>`.
-   Executes `sp_GetAllPatients` as a stored procedure.
-   Reads the returned records using `SqlDataReader`.
-   Maps patient fields into `Patientclss` objects.
-   Adds each object to the list and returns the list.

The existing `SelectPatientDB(int id)` method was reused for retrieving
an individual patient's profile.

## 4. PatientController Implementation

The controller-level authorization was changed to:

`[Authorize]`

Role-based authorization was then applied to the individual endpoints.

  ----------------------------------------------------------------------------------
  HTTP method       Route                        Allowed role      Purpose
  ----------------- ---------------------------- ----------------- -----------------
  GET               `/Patient/GetProfile/{id}`   Patient           Retrieves an
                                                                   individual
                                                                   patient profile

  GET               `/Patient/GetAllPatients`    Doctor            Retrieves all
                                                                   registered
                                                                   patients
  ----------------------------------------------------------------------------------

The profile endpoint retains the existing `SelectPatientDB(int id)`
DBclss method. The new patient-list endpoint calls
`SelectAllPatientsDB()`.

## 5. Testing and Verification

All Phase 6 tests were completed successfully in Swagger.

  Test                             Result
  -------------------------------- ----------------------
  Patient token → GetProfile       Passed
  Doctor token → GetProfile        Rejected as expected
  Doctor token → GetAllPatients    Passed
  Patient token → GetAllPatients   Rejected as expected
  No token → either endpoint       Rejected as expected

## 6. Phase 6 Outcome

Patient management functionality is implemented and verified. Patients
can access their profile, while doctors can retrieve the patient
directory. Both endpoints require a valid JWT token and enforce the
intended role restrictions.

No database schema changes or stored procedure modifications were
required in this phase.

---------------------------------------------------------------------------------------------------------------------------



## Phase 7: Appointment Management

**Status:** Completed and tested\
**Backend:** ASP.NET Core Web API (.NET 8)\
**Database:** Microsoft SQL Server (`MediSlotDB`)\
**Data access:** ADO.NET with `System.Data.SqlClient`\
**Database approach:** Database-First with stored procedures

## 1. Objective

Phase 7 implemented appointment management functionality. Patients can
book appointments and view their appointments. Doctors can view
appointments assigned to them and update appointment statuses. Both
authenticated roles can retrieve appointment details by ID.

## 2. Models and DTOs

The following classes were added:

-   `Appointmentclss.cs`: Represents appointment information, including
    appointment ID, patient ID, doctor ID, date, time, reason, status,
    and relevant display fields.
-   `BookAppointmentDTO.cs`: Contains the patient ID, doctor ID,
    appointment date, appointment time, and reason required to book an
    appointment.
-   `UpdateAppointmentStatusDTO.cs`: Contains the appointment ID and new
    status.

## 3. DBclss Implementation

The following methods were added to `DBclss.cs`:

  ----------------------------------------------------------------------------------------
  Method                            Stored procedure               Purpose
  --------------------------------- ------------------------------ -----------------------
  `BookAppointmentDB()`             `sp_BookAppointment`           Books an appointment

  `SelectPatientAppointmentsDB()`   `sp_GetPatientAppointments`    Retrieves appointments
                                                                   for a patient

  `SelectDoctorAppointmentsDB()`    `sp_GetDoctorAppointments`     Retrieves appointments
                                                                   for a doctor

  `SelectAppointmentDB()`           `sp_GetAppointmentById`        Retrieves an
                                                                   appointment by ID

  `UpdateAppointmentStatusDB()`     `sp_UpdateAppointmentStatus`   Updates appointment
                                                                   status
  ----------------------------------------------------------------------------------------

All methods use ADO.NET and execute existing stored procedures. No
stored procedure changes were required.

### Doctor appointment result mapping correction

During testing, `sp_GetDoctorAppointments` did not return a `doctor_id`
column in its result set. The initial mapping attempted to read
`dr["doctor_id"]`, causing an `IndexOutOfRangeException`.

The mapping was corrected to use the `doctor_id` parameter already
passed into the method:

`obj.doctor_id = doctor_id;`

This resolved the result-column mapping issue without modifying the
stored procedure.

## 4. AppointmentController Implementation

The `AppointmentController.cs` controller was created with these
endpoints:

  ------------------------------------------------------------------------------------------------------
  HTTP method       Route                                            Allowed role      Purpose
  ----------------- ------------------------------------------------ ----------------- -----------------
  POST              `/api/Appointment/BookAppointment`               Patient           Books an
                                                                                       appointment

  GET               `/api/Appointment/GetPatientAppointments/{id}`   Patient           Retrieves patient
                                                                                       appointments

  GET               `/api/Appointment/GetDoctorAppointments/{id}`    Doctor            Retrieves doctor
                                                                                       appointments

  GET               `/api/Appointment/GetAppointmentById/{id}`       Patient and       Retrieves
                                                                     Doctor            appointment
                                                                                       details

  PUT               `/api/Appointment/UpdateAppointmentStatus`       Doctor            Updates
                                                                                       appointment
                                                                                       status
  ------------------------------------------------------------------------------------------------------

All endpoints require a valid JWT token. Role-based authorization is
applied to the relevant operations.

## 5. Testing and Verification

All Phase 7 endpoint and authorization tests passed in Swagger.

  Test                                              Result
  ------------------------------------------------- ----------------------
  Book appointment using Patient token              Passed
  Get patient appointments using Patient token      Passed
  Get doctor appointments using Doctor token        Passed
  Get appointment by ID using an authorized token   Passed
  Update appointment status using Doctor token      Passed
  Incorrect role access                             Rejected as expected
  Request without a token                           Rejected as expected

The doctor appointment result mapping issue was corrected and the
endpoint was retested successfully.

## 6. Phase 7 Outcome

Appointment management functionality is implemented and verified.
Patients can book and view appointments, while doctors can view their
appointments and update appointment statuses. Both roles can retrieve
appointment details by ID.

No database schema changes or stored procedure modifications were
required in this phase.

-------------------------------------------------------------------------------------------------------------------------------


## Phase 8: Consultation Management

**Status:** Completed and tested\
**Backend:** ASP.NET Core Web API (.NET 8)\
**Project namespaces:** `MediSlot.Models` and `MediSlot.DTOs`\
**Database:** Microsoft SQL Server (`MediSlotDB`)\
**Data access:** ADO.NET with `System.Data.SqlClient`

## 1. Objective

Phase 8 implemented consultation management. Doctors can add
consultation details, patients can retrieve their consultation history,
and doctors can retrieve consultations they have conducted.

## 2. Models and DTOs

Created: - `Consultationclss.cs` in the `MediSlot.Models` namespace. -
`AddConsultationDTO.cs` in the `MediSlot.DTOs` namespace.

## 3. DBclss Implementation

Added the following methods using the existing stored procedures:

  -----------------------------------------------------------------------------------------
  Method                             Stored procedure               Purpose
  ---------------------------------- ------------------------------ -----------------------
  `AddConsultationDB()`              `sp_AddConsultation`           Adds consultation
                                                                    details

  `SelectPatientConsultationsDB()`   `sp_GetPatientConsultations`   Retrieves patient
                                                                    consultation history

  `SelectDoctorConsultationsDB()`    `sp_GetDoctorConsultations`    Retrieves doctor
                                                                    consultation history
  -----------------------------------------------------------------------------------------

No stored procedure changes were required.

### Doctor ID result mapping

The doctor consultation result set does not include a `doctor_id`
column. The model property is populated from the method parameter:

`obj.doctor_id = doctor_id;`

## 4. ConsultationController Implementation

  --------------------------------------------------------------------------------------------------------
  HTTP method       Route                                              Allowed role      Purpose
  ----------------- -------------------------------------------------- ----------------- -----------------
  POST              `/api/Consultation/AddConsultation`                Doctor            Adds consultation
                                                                                         details

  GET               `/api/Consultation/GetPatientConsultations/{id}`   Patient           Retrieves patient
                                                                                         consultation
                                                                                         history

  GET               `/api/Consultation/GetDoctorConsultations/{id}`    Doctor            Retrieves doctor
                                                                                         consultation
                                                                                         history
  --------------------------------------------------------------------------------------------------------

All endpoints require a valid JWT token and enforce the specified role.

## 5. Testing and Verification

All Phase 8 endpoint and authorization tests passed in Swagger.

  Test                                            Result
  ----------------------------------------------- ----------------------
  Add consultation using Doctor token             Passed
  Get patient consultations using Patient token   Passed
  Get doctor consultations using Doctor token     Passed
  Patient token → AddConsultation                 Rejected as expected
  Doctor token → GetPatientConsultations          Rejected as expected
  Patient token → GetDoctorConsultations          Rejected as expected
  Request without a token                         Rejected as expected

## 6. Phase 8 Outcome

Consultation management functionality is implemented and verified.
Doctors can add consultation records, patients can view their
consultation history, and doctors can view consultations they have
conducted.




--------------------------------------------------------------------------------------------------------------------------


## Phase 9: Prescription Management

**Status:** Completed and tested\
**Backend:** ASP.NET Core Web API (.NET 8)\
**Project namespaces:** `MediSlot.DTOs` and `MediSlot.Models`\
**Database:** Microsoft SQL Server (`MediSlotDB`)\
**Data access:** ADO.NET using `System.Data.SqlClient`\
**Approach:** Database-First with stored procedures

## 1. Objective

Phase 9 implemented prescription management. Doctors can create
prescriptions and add medicine items. Patients can retrieve their
prescriptions, and authenticated patients or doctors can retrieve a
prescription by ID.

## 2. Existing Stored Procedures Reused

  -----------------------------------------------------------------------
  Stored procedure                    Purpose
  ----------------------------------- -----------------------------------
  `sp_CreatePrescription`             Creates a prescription and returns
                                      its generated ID

  `sp_AddPrescriptionItem`            Adds a medicine item to a
                                      prescription

  `sp_GetPatientPrescriptions`        Retrieves prescriptions belonging
                                      to a patient

  `sp_GetPrescriptionById`            Retrieves a prescription and its
                                      medicine items by ID
  -----------------------------------------------------------------------

The existing procedures were reused because their database operations
were already created in Phase 2. This avoids duplicating SQL logic in
the API and maintains the database-first approach. No procedure changes
were needed.

## 3. Model and DTO Design

### `Prescriptionclss.cs` -- `MediSlot.Models`

Represents prescription and medicine-item information returned by the
API. It maps the columns returned by the retrieval procedures into a C#
object that ASP.NET Core can serialize into JSON.

Prescription and medicine-item properties are included in the same model
because the retrieval procedures return prescription information
together with its medicine-item rows. A list can therefore represent
prescriptions with multiple items without adding a nested object
structure.

### `PrescriptionCreateDTO.cs` -- `MediSlot.DTOs`

Contains `consultation_id`, `patient_id`, `doctor_id`,
`prescription_date`, and `remarks`.

A DTO is used because these are the fields accepted when creating a
prescription. Database-generated values such as `prescription_id` and
medicine-item details are not part of this request. Separating input
data from the response model makes the request shape specific to this
operation.

### `PrescriptionItemDTO.cs` -- `MediSlot.DTOs`

Contains `prescription_id`, `medicine_name`, `dosage`, `frequency`,
`duration`, and `instructions`.

A separate DTO is used because adding a medicine item is a distinct
operation with different input fields and a different stored procedure.
Separate request types avoid combining unrelated inputs into one
oversized DTO.

## 4. DBclss Implementation

  -----------------------------------------------------------------------------------------
  Method                             Stored procedure               Purpose
  ---------------------------------- ------------------------------ -----------------------
  `CreatePrescriptionDB()`           `sp_CreatePrescription`        Creates a prescription
                                                                    and returns its ID

  `AddPrescriptionItemDB()`          `sp_AddPrescriptionItem`       Adds a medicine item

  `SelectPatientPrescriptionsDB()`   `sp_GetPatientPrescriptions`   Retrieves a patient's
                                                                    prescriptions

  `SelectPrescriptionByIdDB()`       `sp_GetPrescriptionById`       Retrieves a
                                                                    prescription by ID
  -----------------------------------------------------------------------------------------

### Why `ExecuteScalar()` is used for creation

The create procedure returns the newly generated prescription ID.
`ExecuteScalar()` retrieves the first value from the first row, so it is
suitable for returning this single ID. `ExecuteNonQuery()` is not used
here because the API needs the generated value.

### Why `ExecuteNonQuery()` is used for adding an item

Adding a medicine item is an insert operation and the API does not need
to read a result set. `ExecuteNonQuery()` executes the procedure without
returning rows.

### Why `SqlDataReader` is used for retrieval

The retrieval procedures return rows. `SqlDataReader` reads each row and
maps its columns into `Prescriptionclss`. A list is returned because a
prescription can contain multiple medicine items.

### Why ADO.NET and stored procedures are retained

The project already uses `System.Data.SqlClient`, ADO.NET, and stored
procedures. Continuing with them keeps the implementation consistent and
avoids introducing Entity Framework or a different data-access pattern.

## 5. PrescriptionController Implementation

  ----------------------------------------------------------------------------------------------------
  HTTP method       Route                                          Allowed role      Purpose
  ----------------- ---------------------------------------------- ----------------- -----------------
  POST              `/Prescription/CreatePrescription`             Doctor            Creates a
                                                                                     prescription

  POST              `/Prescription/AddPrescriptionItem`            Doctor            Adds a medicine
                                                                                     item

  GET               `/Prescription/GetPatientPrescriptions/{id}`   Patient           Retrieves patient
                                                                                     prescriptions

  GET               `/Prescription/GetPrescriptionById/{id}`       Patient and       Retrieves a
                                                                   Doctor            prescription by
                                                                                     ID
  ----------------------------------------------------------------------------------------------------

Each controller action handles an HTTP request and delegates database
work to the matching `DBclss` method. This keeps request handling
separate from SQL execution while retaining the project's simple
controller-and-DB-class structure.

Doctor authorization is applied to prescription creation and
medicine-item insertion because these are doctor operations. Patient
authorization is applied to the patient prescription-list endpoint. Both
roles can access the prescription-by-ID endpoint under the current
project authorization design.

The controller follows the explicit route naming convention established
by `AuthController`, rather than using `[Route("api/[controller]")]`.

## 6. Testing and Verification

All Phase 9 endpoint and authorization tests passed in Swagger.

  Test                                            Result
  ----------------------------------------------- ----------------------
  Create prescription using Doctor token          Passed
  Add prescription item using Doctor token        Passed
  Get patient prescriptions using Patient token   Passed
  Get prescription by ID using Patient token      Passed
  Get prescription by ID using Doctor token       Passed
  Patient token → Create prescription             Rejected as expected
  Patient token → Add prescription item           Rejected as expected
  Doctor token → Get patient prescriptions        Rejected as expected
  Request without a token                         Rejected as expected

## 7. Phase 9 Outcome

Prescription management functionality is implemented and verified.
Doctors can create prescriptions and add medicine items. Patients can
retrieve their prescriptions, and both authenticated roles can retrieve
a prescription by ID.

No database schema changes or stored procedure modifications were
required.

-----------------------------------------------------------------------------------------------------------------------------------



## Phase 10: API Integration and Final Testing

### 1. Objective

The objective of Phase 10 was to verify that the complete MediSlot ASP.NET Core Web API works correctly as one integrated backend application.

The API endpoints developed in the earlier phases were tested to confirm that:
- The controllers and routes are accessible.
- The stored procedures are called through the corresponding ADO.NET methods.
- Patient and doctor workflows work across the different modules.
- JWT authentication is working.
- Role-based authorization restricts access to the intended endpoints.
- The backend can support the complete appointment-to-prescription workflow.

**Result:** All API endpoints were tested successfully and are working.

### 2. Integration of Backend Modules

| Module | Main functionality |
|---|---|
| Authentication | Patient registration, doctor registration, login and JWT token generation |
| Patient Management | Get patient profile and retrieve all patients |
| Doctor Management | Get all doctors, get doctor by ID and search doctors by specialization |
| Appointment Management | Book appointments, view appointments and update appointment status |
| Consultation Management | Add consultations and retrieve patient/doctor consultations |
| Prescription Management | Create prescriptions, add medicine items and retrieve prescriptions |

### 3. API Endpoint Verification

#### Authentication

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/Auth/PatientRegister` | Register a patient |
| POST | `/Auth/DoctorRegister` | Register a doctor |
| POST | `/Auth/Login` | Authenticate a user and generate a JWT |

#### Patient Management

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/Patient/GetProfile/{id}` | Retrieve a patient profile |
| GET | `/Patient/GetAllPatients` | Retrieve all patients |

#### Doctor Management

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/Doctor/GetProfile/{id}` | Retrieve a doctor profile |
| GET | `/Doctor/GetAllDoctors` | Retrieve all doctors |
| GET | `/Doctor/GetDoctorById/{id}` | Retrieve a doctor by ID |
| GET | `/Doctor/SearchDoctors/{specialization}` | Search doctors by specialization |

#### Appointment Management

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/Appointment/BookAppointment` | Book an appointment |
| GET | `/Appointment/GetPatientAppointments/{id}` | Retrieve a patient's appointments |
| GET | `/Appointment/GetDoctorAppointments/{id}` | Retrieve a doctor's appointments |
| GET | `/Appointment/GetAppointmentById/{id}` | Retrieve an appointment by ID |
| PUT | `/Appointment/UpdateAppointmentStatus` | Update an appointment status |

#### Consultation Management

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/Consultation/AddConsultation` | Add a consultation |
| GET | `/Consultation/GetPatientConsultations/{id}` | Retrieve a patient's consultations |
| GET | `/Consultation/GetDoctorConsultations/{id}` | Retrieve a doctor's consultations |

#### Prescription Management

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/Prescription/CreatePrescription` | Create a prescription |
| POST | `/Prescription/AddPrescriptionItem` | Add a medicine item to a prescription |
| GET | `/Prescription/GetPatientPrescriptions/{id}` | Retrieve a patient's prescriptions |
| GET | `/Prescription/GetPrescriptionById/{id}` | Retrieve a prescription and its items |

### 4. End-to-End Workflow

The complete application workflow connects the modules in the following order:

1. A patient or doctor registers through the authentication endpoints.
2. The backend obtains the next registration ID using `sp_GetMaxRegId` and uses it for the corresponding Login and Patient/Doctor records.
3. The user logs in and receives a JWT token.
4. An authenticated patient browses the doctor directory and searches for doctors by specialization.
5. The patient books an appointment with a selected doctor.
6. The doctor views the appointment and updates its status.
7. The doctor adds a consultation for the appointment.
8. The doctor creates a prescription associated with the consultation.
9. The doctor adds one or more medicine items to the prescription.
10. The patient retrieves their appointments, consultations and prescriptions.

All API endpoints were reported as working during final testing.

### 5. JWT Authentication and Role-Based Authorization

JWT authentication was implemented in Phase 4 and verified again during integration testing.

- A successful login returns a JWT token.
- The token contains the user's registration ID and role.
- Protected endpoints require a valid bearer token.
- Patient-only and doctor-only endpoints use role-based authorization.
- Endpoints intended for both authenticated roles use `[Authorize]`.

The API was tested with patient and doctor tokens to verify access to the relevant endpoints.

### 6. Why Integration Testing Was Important

Testing each endpoint separately helps verify individual operations. However, integration testing checks whether the modules work together using the IDs and data produced by earlier operations.

For example, the appointment ID generated during booking is needed when adding a consultation. The consultation ID is then needed when creating a prescription, and the prescription ID is needed when adding prescription items.

Testing this sequence helps identify problems involving:
- Incorrect route or HTTP method configuration.
- Incorrect stored procedure names or parameters.
- Database result mapping.
- Passing IDs between related operations.
- JWT authentication and role restrictions.

### 7. Final Backend Structure

The backend uses the following implementation approach:

- **ASP.NET Core Web API (.NET 8):** Provides the REST API endpoints.
- **C#:** Implements the application and database interaction logic.
- **ADO.NET (`System.Data.SqlClient`):** Connects to SQL Server and executes stored procedures.
- **SQL Server:** Stores MediSlot application data.
- **Stored procedures:** Handle database operations.
- **JWT:** Provides token-based authentication.
- **Role-based authorization:** Restricts endpoints according to user roles.
- **Swagger:** Supports API exploration and testing.

The existing `DBclss` approach, DTOs, models, controllers and stored procedures were retained. Entity Framework was not introduced.

### 8. Known Limitations and Production Considerations

The following points remain considerations before using the project in a real production environment:

1. **Password storage:** The current learning-project implementation compares and stores passwords as plain text. A production system must use an appropriate password-hashing approach.
2. **Record ownership:** Role authorization restricts access by role, but endpoints that accept record IDs should also verify that the requested record belongs to the authenticated user where applicable. This helps prevent unauthorized access to another patient's or doctor's records.
3. **Registration ID generation:** The current approach uses `sp_GetMaxRegId` and a transaction in the backend. It should be reviewed under realistic concurrent registration loads before production use.
4. **JWT secret:** The development JWT secret should be replaced with a securely managed secret before deployment.

These are recorded as limitations and future improvements; they are not claimed as completed changes in this phase.

### 9. Phase 10 Outcome

Phase 10 is complete.

- All API endpoints are working.
- The backend modules are integrated.
- The complete workflow can be tested through the API.
- JWT authentication and role-based authorization are implemented.
- The backend is ready for frontend integration.

### 10. Overall Backend Project Status

With the completion of Phase 10, the **MediSlot Core API backend is complete**.

| Phase | Description | Status |
|---|---|---|
| Phase 1 | Database Design and Implementation | Completed |
| Phase 2 | Stored Procedure Development | Completed |
| Phase 3 | ASP.NET Core Web API Setup and Implementation | Completed |
| Phase 4 | JWT Authentication and Authorization | Completed |
| Phase 5 | Doctor Management | Completed |
| Phase 6 | Patient Management | Completed |
| Phase 7 | Appointment Management | Completed |
| Phase 8 | Consultation Management | Completed |
| Phase 9 | Prescription Management | Completed |
| Phase 10 | API Integration and Final Testing | Completed |



---------------------------------------------------------------------------------------------------------------------------------



# Phase 11 – Angular Project Setup

## 1. Objective

To create the MediSlotFrontend application using Angular 19 and configure its basic standalone application architecture.

## 2. Technologies Used

- Angular 19.2.x
- TypeScript 5.7.x
- HTML5
- CSS3
- Angular Router
- Angular HttpClient
- Jasmine and Karma

## 3. Project Creation

Created the Angular project named `MediSlotFrontend` inside the specified project directory.

Configured the project with:
- Standalone component architecture.
- CSS styling.
- Angular routing.
- Client-side rendering.
- Default unit testing configuration.

## 4. Application Configuration

### app.config.ts

Configured the application providers using:

- `provideZoneChangeDetection()` for change detection.
- `provideRouter()` for application navigation.
- `provideHttpClient()` for communicating with the ASP.NET Core Web API.

These providers are configured centrally so they can be used throughout the application.

### app.routes.ts

Created the central routing configuration file.

The route array is initially empty because the feature components will be implemented in subsequent phases.

### app.component.ts

Created the root standalone component and imported `RouterOutlet`.

The root component acts as the main container for displaying the different pages of the application.

### app.component.html

Added the router outlet to display the component associated with the current route.

### CSS Configuration

Added basic global styling and root component styling to maintain consistent page dimensions and typography.

## 5. Design Decisions

1. **Standalone architecture:** Used standalone components instead of NgModules to follow Angular 19 conventions and avoid unnecessary module configuration.

2. **Centralized routing:** Used a separate `app.routes.ts` file to keep navigation definitions organized.

3. **Centralized HTTP configuration:** Configured HttpClient in `app.config.ts` so all API services can use it.

4. **Pure CSS:** Used normal CSS instead of introducing external UI libraries, keeping the frontend lightweight and simple.

5. **Separate feature components:** Each application page will have its own component folder containing TypeScript, HTML, CSS and specification files. This keeps individual features organized and easier to maintain.

## 6. Result

Successfully established the initial Angular application structure for MediSlotFrontend.

The application is ready for API service development, authentication implementation and feature component creation.



------------------------------------------------------------------------------------------------------------------------------------




# Phase 13 – JWT Authentication and Route Protection

## 1. Objective

To implement JWT-based authentication in the Angular frontend and establish route protection based on user authentication and role.

## 2. Files Created

- `src/app/interceptors/auth.interceptor.ts`
- `src/app/guards/auth.guard.ts`

## 3. Files Modified

- `src/app/services/auth.service.ts`
- `src/app/app.config.ts`

## 4. Authentication Service Changes

Added the following methods to AuthService:

- `storeLoginData()`
- `getToken()`
- `getRegId()`
- `getRole()`
- `isLoggedIn()`
- `logout()`

These methods manage authentication information using browser localStorage.

After successful login, the JWT token, registration ID and user role are stored.

This information can be accessed by other components and services throughout the application.

## 5. JWT Interceptor

Created a functional HTTP interceptor using Angular's `HttpInterceptorFn`.

The interceptor:

1. Retrieves the JWT token from AuthService.
2. Checks whether the request is an authentication request.
3. Skips adding the token to public authentication endpoints.
4. Adds the Authorization header to other requests when a token exists.
5. Forwards the request to the backend.

The Authorization header uses the following format:

`Authorization: Bearer [JWT_TOKEN]`

### Reason for using an interceptor

Without an interceptor, every protected API service method would need to manually attach the JWT token.

The interceptor centralizes this operation and avoids repeated code.

## 6. Application Configuration

Modified `app.config.ts` to register the interceptor using:

`provideHttpClient(withInterceptors([authInterceptor]))`

This makes the interceptor available for HTTP requests throughout the application.

## 7. Authentication Guard

Created a functional route guard using `CanActivateFn`.

The guard checks:

- Whether a JWT token exists.
- Whether the stored user role matches the required role specified in the route configuration.

Unauthenticated users are redirected to the login page.

Users with an incorrect role are redirected to their respective dashboards.

### Reason for using a guard

The guard prevents users from navigating to frontend pages that are restricted to another user role.

Backend JWT authentication and authorization remain responsible for securing API access.

## 8. Design Decisions

1. **localStorage:** Used to retain authentication information across page navigation and browser refreshes.

2. **Functional interceptor:** Used Angular's functional interceptor approach instead of creating a class-based interceptor.

3. **Centralized token management:** Token storage and retrieval are handled through AuthService.

4. **Centralized HTTP authorization:** The interceptor attaches JWT tokens automatically instead of repeating header configuration in every API service.

5. **Functional route guard:** Used `CanActivateFn` to implement simple authentication and role checks.

6. **Backend authorization:** Frontend route protection is supplementary. The ASP.NET Core backend remains responsible for validating JWT tokens and enforcing API permissions.

## 9. Result

Implemented the basic JWT authentication infrastructure for MediSlotFrontend.

The application now has the necessary authentication service methods, HTTP interceptor and route guard for protecting patient and doctor pages.

Actual login integration and application of the guard to feature routes will be completed in the subsequent phases.



------------------------------------------------------------------------------------------------------------------------------------



# Phase 14 – Login and Registration Pages

## 1. Objective

To implement the authentication pages of MediSlotFrontend and connect them to the existing ASP.NET Core authentication APIs.

## 2. Components Created

| Component | Responsibility |
|---|---|
| LoginComponent | User login and role-based navigation |
| PatientRegisterComponent | Patient registration |
| DoctorRegisterComponent | Doctor registration |

Each component contains:
- TypeScript file
- HTML template
- CSS stylesheet
- Jasmine specification file

## 3. Routes Configured

| Route | Component |
|---|---|
| `/login` | LoginComponent |
| `/register/patient` | PatientRegisterComponent |
| `/register/doctor` | DoctorRegisterComponent |

The root route redirects to `/login`.

## 4. Login Implementation

The login component collects username and password through a template-driven form.

It calls the `login()` method from AuthService.

After successful authentication:

1. The backend returns the JWT token, registration ID and role.
2. AuthService stores the authentication information in localStorage.
3. The component checks the returned role.
4. Patient users are directed to the patient dashboard.
5. Doctor users are directed to the doctor dashboard.

Dashboard routes will be implemented in Phase 15.

## 5. Patient Registration

The patient registration component collects:

- Username
- Password
- Patient name
- Date of birth
- Gender
- Phone
- Email
- Address

It calls the `patientRegister()` method from AuthService.

The registration data is submitted as a JSON object to:

`POST /Auth/PatientRegister`

After successful registration, a success message is displayed and the form is cleared.

## 6. Doctor Registration

The doctor registration component collects:

- Username
- Password
- Doctor name
- Specialization
- Qualification
- Experience years
- Consultation fee
- Phone
- Email

It calls the `doctorRegister()` method from AuthService.

The registration data is submitted as a JSON object to:

`POST /Auth/DoctorRegister`

After successful registration, a success message is displayed and the form is cleared.

## 7. Technologies and Angular Features Used

- Standalone components
- FormsModule
- Template-driven forms
- Two-way data binding using ngModel
- Angular Router
- RouterLink
- AuthService
- HttpClient
- RxJS Observable subscriptions

## 8. Design Decisions

1. **Separate registration components:** Patient and doctor registration have different DTO properties, so separate components make the implementation easier to understand and maintain.

2. **Template-driven forms:** Used FormsModule and ngModel because the forms are straightforward and do not require additional reactive form configuration.

3. **Centralized API communication:** All authentication requests use AuthService instead of writing HTTP calls directly inside components.

4. **Role-based navigation:** The login component checks the role returned by the backend and selects the appropriate dashboard destination.

5. **LocalStorage:** Authentication information is stored through AuthService, keeping storage operations outside the component.

6. **Separate HTML and CSS:** Each component maintains its own layout and styling without external UI libraries.

7. **Simple status messages:** Registration and login results are displayed directly in the component templates.

## 9. Result

Created three authentication pages and connected them to the existing ASP.NET Core authentication endpoints.

The frontend now supports patient registration, doctor registration and login with JWT storage.




------------------------------------------------------------------------------------------------------------------------------------



# Phase 15 – Dashboards, Doctor List and Profile

## 1. Objective

To implement the patient and doctor dashboards, doctor listing and search functionality, and profile pages for both user roles.

## 2. Components Created

| Component | Responsibility |
|---|---|
| PatientDashboardComponent | Displays patient information and appointments |
| DoctorDashboardComponent | Displays doctor information and patient appointments |
| DoctorListComponent | Displays and searches registered doctors |
| ProfileComponent | Displays patient or doctor profile information |

Each component contains separate TypeScript, HTML, CSS and specification files.

## 3. Patient Dashboard

The patient dashboard retrieves information using:

- `PatientService.getProfile()`
- `AppointmentService.getPatientAppointments()`

It displays:
- Patient name and basic information.
- Patient appointments.
- Doctor listing navigation.
- Profile navigation.
- Logout functionality.

The registration ID stored during login is used to retrieve the patient profile and appointments.

## 4. Doctor Dashboard

The doctor dashboard retrieves information using:

- `DoctorService.getProfile()`
- `AppointmentService.getDoctorAppointments()`

It displays:
- Doctor name.
- Specialization.
- Qualification.
- Experience.
- Consultation fee.
- Patient appointments.
- Profile navigation.
- Logout functionality.

## 5. Doctor List

The doctor list component uses:

- `DoctorService.getAllDoctors()`
- `DoctorService.searchDoctors()`

It supports:
- Displaying all registered doctors.
- Searching by specialization.
- Restoring the complete doctor list.
- Viewing selected doctor details.

Selected doctor information is displayed within the same component instead of creating a separate doctor details component.

## 6. Profile Component

Created one reusable ProfileComponent for both patients and doctors.

The component identifies the user role using route data.

For patients:
- Calls `PatientService.getProfile()`.

For doctors:
- Calls `DoctorService.getProfile()`.

The component displays the corresponding profile fields in a table.

The registration ID stored during login is used as the profile ID.

## 7. Routes Configured

| Route | Component | Access |
|---|---|---|
| `/patient/dashboard` | PatientDashboardComponent | Patient |
| `/doctor/dashboard` | DoctorDashboardComponent | Doctor |
| `/doctors` | DoctorListComponent | Authenticated |
| `/patient/profile` | ProfileComponent | Patient |
| `/doctor/profile` | ProfileComponent | Doctor |

All protected routes use the authentication guard created in Phase 13.

## 8. Technologies Used

- Angular standalone components.
- CommonModule.
- FormsModule.
- Angular Router.
- RouterLink.
- AuthService.
- PatientService.
- DoctorService.
- AppointmentService.
- RxJS Observables.
- HTML tables.
- Pure CSS.

## 9. Design Decisions

1. **Separate dashboards:** Patient and doctor dashboards display different information and use different backend endpoints, so separate components were created.

2. **Reusable profile component:** Both user roles need profile viewing functionality. A single component uses route data to decide which profile API to call.

3. **Doctor listing:** DoctorService already provides methods for retrieving and searching doctors, so the component directly uses these existing methods.

4. **Inline doctor details:** Selected doctor information is displayed in the existing component to avoid creating an unnecessary additional component.

5. **Registration ID:** AuthService supplies the logged-in user's registration ID, avoiding the need to manually enter profile IDs.

6. **Authentication guard:** Protected routes use the existing guard to restrict access according to the user's role.

7. **Separate CSS files:** Each component maintains its own styling using pure CSS without external UI libraries.

8. **Observable subscriptions:** API requests are handled using the subscribe method, consistent with the implementation of the earlier components.

## 10. Result

Implemented the main patient and doctor dashboard functionality.

The frontend now supports:
- Viewing patient information.
- Viewing doctor information.
- Viewing patient and doctor appointments.
- Listing registered doctors.
- Searching doctors by specialization.
- Viewing individual doctor details.
- Viewing patient and doctor profiles.
- Role-based dashboard and profile navigation.




------------------------------------------------------------------------------------------------------------------------------------



# Phase 16 – Appointment Booking and Management

## 1. Objective

Implement appointment booking and management functionality in MediSlotFrontend.

The patient should be able to:

- Browse available doctors.
- Search doctors by specialization.
- View individual doctor details.
- Book an appointment with a selected doctor.
- View their booked appointments.
- View individual appointment details.

The doctor should be able to:

- View patient appointments.
- View individual appointment details.
- Update appointment status.

This phase integrates the existing Angular services with the ASP.NET Core backend appointment APIs.

---

## 2. Components Created

### 2.1 BookAppointmentComponent

Location:

`src/app/book-appointment/`

Files:

- `book-appointment.component.ts`
- `book-appointment.component.html`
- `book-appointment.component.css`
- `book-appointment.component.spec.ts`

Responsibilities:

1. Retrieve the doctor ID from the route parameter.
2. Load the selected doctor's information.
3. Retrieve the logged-in patient's ID through AuthService.
4. Display a booking form.
5. Collect appointment date, time and reason.
6. Submit the booking request.
7. Display success or error messages.
8. Navigate to appointment management after successful booking.

### 2.2 AppointmentManagementComponent

Location:

`src/app/appointment-management/`

Files:

- `appointment-management.component.ts`
- `appointment-management.component.html`
- `appointment-management.component.css`
- `appointment-management.component.spec.ts`

Responsibilities:

1. Identify the logged-in user's role.
2. Load appointments based on the user's role.
3. Display appointment information.
4. Retrieve individual appointment details.
5. Allow doctors to update appointment status.
6. Refresh appointment information after a successful update.

A shared component is used because both patients and doctors need appointment management, but they retrieve different appointment lists.

---

## 3. Existing Files Modified

### 3.1 doctor-list.component.ts

Added AuthService to identify the logged-in user's role.

The component now determines whether the current user is a patient or doctor.

### 3.2 doctor-list.component.html

Added the Book Appointment button inside the selected doctor's details section.

The button is visible only to patients.

It navigates using:

`/appointments/book/:doctorId`

The selected doctor's ID is passed dynamically through RouterLink.

Also corrected dashboard navigation:

- Patient → `/patient/dashboard`
- Doctor → `/doctor/dashboard`

### 3.3 patient-dashboard.component.html

Added navigation to:

`/appointments`

Patients can now access complete appointment management from their dashboard.

### 3.4 doctor-dashboard.component.html

Added navigation to:

`/appointments`

Doctors can access patient appointments and update appointment status.

### 3.5 app.routes.ts

Added two routes:

Patient booking:

`/appointments/book/:doctorId`

Appointment management:

`/appointments`

The existing authGuard protects both routes.

---

## 4. Routing Configuration

| Route | Access | Purpose |
|---|---|---|
| `/doctors` | Authenticated users | Browse doctors |
| `/appointments/book/:doctorId` | Patient | Book appointment |
| `/appointments` | Patient and Doctor | Manage appointments |
| `/patient/dashboard` | Patient | Patient dashboard |
| `/doctor/dashboard` | Doctor | Doctor dashboard |
| `/patient/profile` | Patient | Patient profile |
| `/doctor/profile` | Doctor | Doctor profile |

### Why is the booking route patient-only?

Doctors should not book appointments through the patient booking workflow.

The route uses:

`data: { role: 'Patient' }`

### Why does appointment management not specify a role?

Both patients and doctors need access to this page.

The authGuard checks authentication, and the component determines which appointment API to call based on the logged-in role.

---

## 5. API Integration

The existing AppointmentService and DoctorService from Phase 12 were reused.

| Service method | HTTP method | Backend endpoint | Purpose |
|---|---|---|---|
| `getDoctorById()` | GET | `/Doctor/GetDoctorById/{id}` | Load selected doctor |
| `bookAppointment()` | POST | `/Appointment/BookAppointment` | Book appointment |
| `getPatientAppointments()` | GET | `/Appointment/GetPatientAppointments/{id}` | Load patient appointments |
| `getDoctorAppointments()` | GET | `/Appointment/GetDoctorAppointments/{id}` | Load doctor appointments |
| `getAppointmentById()` | GET | `/Appointment/GetAppointmentById/{id}` | Load appointment details |
| `updateAppointmentStatus()` | PUT | `/Appointment/UpdateAppointmentStatus` | Update appointment status |

No additional API service was created.

---

## 6. DTOs Used

### 6.1 BookAppointmentDTO

```typescript
export interface BookAppointmentDTO {
  patient_id: number;
  doctor_id: number;
  appointment_date: string;
  appointment_time: string;
  reason: string;
}
```

The patient ID comes from AuthService.

The doctor ID comes from the route parameter.

The remaining values are collected from the booking form.

### 6.2 UpdateAppointmentStatusDTO

```typescript
export interface UpdateAppointmentStatusDTO {
  appointment_id: number;
  status: string;
}
```

The appointment ID comes from the selected appointment.

The status is entered by the doctor.

The frontend does not assume predefined status values because the permitted values are determined by the backend.

---

## 7. Important API Integration Issues and Their Solutions

During testing, two API integration problems were identified and corrected.

These are important because the backend was working correctly, but Angular was not interpreting its responses correctly.

### 7.1 Issue One – Appointment Booking Returned HTTP 400

**Observed error:**

```text
POST /Appointment/BookAppointment

400 Bad Request

One or more validation errors occurred.
```

The booking API worked successfully when tested through Swagger, but the Angular request returned a validation error.

The successful Swagger request used:

```json
{
  "patient_id": 8,
  "doctor_id": 9,
  "appointment_date": "2027-01-05",
  "appointment_time": "10:30:00",
  "reason": "Chest discomfort and occasional shortness of breath"
}
```

The Angular time input returned a value in this format:

`10:30`

However, the successful backend request used:

`10:30:00`

**Cause:**

The Angular time input returned `HH:mm`, whereas the backend expected a time value compatible with the `HH:mm:ss` format.

**Solution:**

Updated the appointment request to append seconds when necessary.

```typescript
const appointmentData: BookAppointmentDTO = {
  patient_id: this.patientId,
  doctor_id: this.doctorId,
  appointment_date: this.appointment_date,
  appointment_time: this.appointment_time.length === 5
    ? this.appointment_time + ':00'
    : this.appointment_time,
  reason: this.reason
};
```

This ensures that the request sends:

`10:30:00`

instead of:

`10:30`

**Result:**

The request passed backend validation and the appointment was successfully booked.

### 7.2 Issue Two – HTTP 200 but Angular Reported a JSON Parsing Error

After correcting the time format, the booking operation succeeded on the backend.

However, Angular displayed:

```text
HttpErrorResponse

status: 200
statusText: "OK"

Unexpected token 'A',
"Appointment..." is not valid JSON
```

The backend response was:

```text
Appointment Booked Successfully
```

**Cause:**

Angular HttpClient expects JSON responses by default.

However, the backend returned plain text.

The backend operation succeeded, but Angular attempted to parse the plain-text response as JSON.

This produced a parsing error even though the HTTP response was successful.

**Solution:**

Modified `bookAppointment()` in `appointment.service.ts`.

```typescript
bookAppointment(data: BookAppointmentDTO): Observable<string> {
  return this.http.post(
    this.apiUrl + 'Appointment/BookAppointment',
    data,
    { responseType: 'text' }
  );
}
```

The `responseType: 'text'` option tells Angular to interpret the response as plain text rather than JSON.

The component was also updated to handle the response as a string.

```typescript
bookAppointment(): void {

  this.message = '';
  this.errorMessage = '';

  if (!this.appointment_date || !this.appointment_time || !this.reason.trim()) {
    this.errorMessage = 'Please fill in all appointment details.';
    return;
  }

  const appointmentData: BookAppointmentDTO = {
    patient_id: this.patientId,
    doctor_id: this.doctorId,
    appointment_date: this.appointment_date,
    appointment_time: this.appointment_time.length === 5
      ? this.appointment_time + ':00'
      : this.appointment_time,
    reason: this.reason
  };

  console.log('Appointment request:', appointmentData);

  this.appointmentService.bookAppointment(appointmentData).subscribe({
    next: (response) => {

      this.message = response || 'Appointment booked successfully.';

      this.appointment_date = '';
      this.appointment_time = '';
      this.reason = '';

    },
    error: (err) => {

      console.error('Error booking appointment:', err);

      this.errorMessage =
        err.error?.message || 'Unable to book appointment. Please try again.';

    }
  });

}
```

**Result:**

Angular correctly received the plain-text response.

The booking operation displayed:

`Appointment Booked Successfully`

### 7.3 Issue Three – Appointment Status Update Returned a JSON Parsing Error

The same problem occurred while updating appointment status.

**Observed error:**

```text
PUT /Appointment/UpdateAppointmentStatus

status: 200
statusText: "OK"

Unexpected token 'A',
"Appointment..." is not valid JSON
```

The backend response was:

```text
Appointment Status Updated Successfully
```

The status update was successfully executed by the backend, but Angular attempted to parse the plain-text response as JSON.

**Cause:**

The `updateAppointmentStatus()` service method used the default JSON response type.

The backend returned plain text instead.

**Solution – Update appointment.service.ts**

Modified the service method:

```typescript
updateAppointmentStatus(data: UpdateAppointmentStatusDTO): Observable<string> {
  return this.http.put(
    this.apiUrl + 'Appointment/UpdateAppointmentStatus',
    data,
    { responseType: 'text' }
  );
}
```

This makes the status update service consistent with the actual backend response type.

**Solution – Update appointment-management.component.ts**

Replaced the status update method:

```typescript
updateAppointmentStatus(): void {

  if (!this.selectedAppointment) {
    this.errorMessage = 'Please select an appointment first.';
    return;
  }

  if (!this.newStatus.trim()) {
    this.errorMessage = 'Please enter an appointment status.';
    return;
  }

  const statusData: UpdateAppointmentStatusDTO = {
    appointment_id: this.selectedAppointment.appointment_id,
    status: this.newStatus.trim()
  };

  this.appointmentService.updateAppointmentStatus(statusData).subscribe({
    next: (response) => {

      this.message = response || 'Appointment status updated successfully.';
      this.errorMessage = '';

      this.getAppointments();
      this.viewAppointment(statusData.appointment_id);

    },
    error: (err) => {

      console.error('Error updating appointment status:', err);

      this.errorMessage = 'Unable to update appointment status.';
      this.message = '';

    }
  });

}
```

**Why was this component method updated?**

The method now:

1. Checks that an appointment is selected.
2. Checks that a status has been entered.
3. Creates the correct UpdateAppointmentStatusDTO.
4. Sends the update request.
5. Displays the actual plain-text response.
6. Refreshes the appointment list.
7. Reloads the updated appointment details.

**Result:**

The doctor can update appointment status successfully without Angular reporting a false JSON parsing error.

---

## 8. Understanding the HTTP 401 Errors During Testing

During the initial Angular testing, several protected API requests returned HTTP 401 Unauthorized.

Affected endpoints included:

- `/Doctor/GetAllDoctors`
- `/Doctor/GetDoctorById/{id}`
- `/Patient/GetProfile/{id}`
- `/Appointment/GetPatientAppointments/{id}`

The booking endpoint also returned an authorization error during initial testing.

The backend APIs require a JWT token in the Authorization header.

The Swagger test succeeded because a valid Bearer token was supplied.

The Angular application uses the Phase 13 authentication interceptor to attach the stored token to protected requests.

The initial 401 errors indicated that the Angular requests were not being accepted as authenticated requests. These should be investigated separately from the later 400 validation and HTTP 200 parsing errors.

The successful booking and status-update tests confirm that their respective request and response handling was corrected. They do not, by themselves, establish that every protected endpoint's authentication issue has been resolved.

---

## 9. Design Decisions

### 9.1 Why use a route parameter for doctor ID?

The selected doctor must be identifiable on the booking page.

Passing the doctor ID through the URL allows the booking component to retrieve the correct doctor information without requiring the user to select the doctor again.

### 9.2 Why use a shared AppointmentManagementComponent?

Both roles need appointment management.

Instead of creating separate patient and doctor appointment components, one component checks the logged-in role and calls the appropriate service method.

This reduces duplicated code.

### 9.3 Why use template-driven forms?

The booking form has a small number of input fields.

Using FormsModule and ngModel provides a straightforward implementation without introducing unnecessary form abstractions.

### 9.4 Why reuse AuthService?

The patient ID and doctor ID are already available through the authenticated login information.

Using AuthService avoids asking users to enter their own IDs.

### 9.5 Why use responseType: 'text'?

The backend returns plain-text messages instead of JSON for the booking and status-update endpoints.

Angular HttpClient defaults to JSON parsing.

Specifying `responseType: 'text'` ensures that Angular interprets the response correctly.

This is an API response-format decision, not a change to the backend's business logic.

### 9.6 Why append seconds to appointment time?

The browser's HTML time input returns `HH:mm`.

The successful backend request uses `HH:mm:ss`.

Appending seconds makes the Angular request match the tested backend request format.

---

## 10. Complete User Workflow

### Patient Workflow

1. Login.
2. Open the patient dashboard.
3. Click Find Doctors.
4. Search doctors by specialization if required.
5. Click View Details.
6. Click Book Appointment.
7. Enter appointment date.
8. Enter appointment time.
9. Enter reason for consultation.
10. Click Confirm Appointment.
11. Receive the backend success message.
12. Click View My Appointments.
13. View appointment records.
14. Select an appointment to view its details.

### Doctor Workflow

1. Login.
2. Open the doctor dashboard.
3. Click Patient Appointments.
4. View patient appointment records.
5. Select an appointment.
6. View appointment details.
7. Enter a backend-supported status.
8. Click Update Status.
9. Receive the backend success message.
10. View the refreshed appointment information.

---

## 11. Testing Checklist

### Doctor Listing and Booking

- [ ] Patient can open the doctor list.
- [ ] Doctor list loads correctly.
- [ ] Specialization search works.
- [ ] View Details displays the selected doctor.
- [ ] Book Appointment button is visible to patients.
- [ ] Booking page loads the correct doctor.
- [ ] Patient ID is retrieved correctly.
- [ ] Doctor ID is retrieved correctly.
- [ ] Appointment time is sent in the required format.
- [ ] Booking request succeeds.
- [ ] Plain-text success response displays correctly.

### Patient Appointment Management

- [ ] Patient appointment list loads.
- [ ] Patient can view appointment details.
- [ ] Patient cannot see the status update controls.
- [ ] Navigation back to the patient dashboard works.

### Doctor Appointment Management

- [ ] Doctor appointment list loads.
- [ ] Doctor can view appointment details.
- [ ] Doctor can update appointment status.
- [ ] Plain-text update response displays correctly.
- [ ] Appointment list refreshes after status update.
- [ ] Selected appointment displays its updated status.

### Authentication

- [ ] Protected requests include the JWT Bearer token.
- [ ] Patient cannot access doctor-only dashboard routes.
- [ ] Doctor cannot access patient-only dashboard routes.
- [ ] Unauthenticated users are redirected to login.

---

## 12. Files and Services Summary

### New Components

- BookAppointmentComponent
- AppointmentManagementComponent

### Modified Components

- DoctorListComponent
- PatientDashboardComponent
- DoctorDashboardComponent

### Modified Routing

- `app.routes.ts`

### Modified Service Methods

In `appointment.service.ts`:

- `bookAppointment()` – explicitly returns plain text.
- `updateAppointmentStatus()` – explicitly returns plain text.

### Existing Services Reused

- AuthService
- DoctorService
- AppointmentService

No additional service layer or backend endpoint was introduced.

---


## 13. Result

Phase 16 implements patient appointment booking and shared patient/doctor appointment management.

The booking and status-update integrations were adjusted to match the actual backend response formats.

The appointment time is also formatted to match the successful backend request.

The remaining verification includes checking all protected API requests and completing the full patient and doctor workflows.

---------------------------------------------------------------------------------------------------------------------------------------



# Phase 17 – Consultation and Prescription Management

## 1. Objective

Implement consultation and prescription management in the MediSlot Angular frontend using the existing ASP.NET Core Web API.

The implementation supports:

- Doctors creating consultations for appointments.
- Patients viewing their consultation history.
- Doctors creating prescriptions for consultations.
- Doctors adding medicine items to prescriptions.
- Patients viewing prescriptions and medicine details.

## 2. Frontend Files Created

### Consultation Management

- `src/app/consultation-management/consultation-management.component.ts`
- `src/app/consultation-management/consultation-management.component.html`
- `src/app/consultation-management/consultation-management.component.css`
- `src/app/consultation-management/consultation-management.component.spec.ts`

### Prescription Management

- `src/app/prescription-management/prescription-management.component.ts`
- `src/app/prescription-management/prescription-management.component.html`
- `src/app/prescription-management/prescription-management.component.css`
- `src/app/prescription-management/prescription-management.component.spec.ts`

## 3. Frontend Files Modified

- `src/app/services/consultation.service.ts`
- `src/app/services/prescription.service.ts`
- `src/app/app.routes.ts`
- `src/app/patient-dashboard/patient-dashboard.component.html`
- `src/app/doctor-dashboard/doctor-dashboard.component.html`

## 4. Backend File Modified

- `MediSlot/Models/DBclss.cs`

The `SelectPrescriptionByIdDB()` method was updated to handle SQL NULL values in prescription-item columns.

## 5. Consultation Management

### Component Purpose

The ConsultationManagementComponent provides consultation functionality for doctors and patients.

### Doctor Functionality

1. Retrieves the logged-in doctor's ID using AuthService.
2. Retrieves the doctor's appointments using AppointmentService.
3. Displays available appointments.
4. Allows the doctor to select an appointment.
5. Obtains the appointment ID, patient ID and doctor ID from the selected appointment.
6. Collects symptoms, diagnosis, doctor notes and consultation date.
7. Sends the AddConsultationDTO to the backend.
8. Refreshes the consultation list after successful creation.

### Patient Functionality

1. Retrieves the logged-in patient's ID.
2. Calls GetPatientConsultations.
3. Displays the patient's consultation history.

### Why an appointment is selected first

A consultation must be associated with an existing appointment.

Selecting an appointment allows the frontend to use the actual appointment, patient and doctor IDs instead of asking the doctor to manually enter those values.

## 6. Prescription Management

### Component Purpose

The PrescriptionManagementComponent allows doctors to create prescriptions and add medicine items. Patients can view their prescription information.

### Doctor Workflow

1. Retrieves the doctor's consultations.
2. Allows the doctor to select a consultation.
3. Uses the selected consultation's ID, patient ID and doctor ID.
4. Creates a prescription.
5. Receives the newly generated prescription ID.
6. Displays the Add Medicine Item form.
7. Uses the prescription ID when adding medicine items.
8. Retrieves prescription details after successfully adding an item.

### Patient Workflow

1. Retrieves the logged-in patient's ID.
2. Calls GetPatientPrescriptions.
3. Displays the patient's prescriptions.
4. Allows the patient to select a prescription.
5. Calls GetPrescriptionById to display medicine details.

### Why prescription creation and medicine insertion are separate

The backend provides two separate endpoints:

- CreatePrescription creates the main prescription record.
- AddPrescriptionItem adds an individual medicine item associated with the prescription.

The prescription ID returned by the first operation is required by the second operation.

## 7. API Response Type Decisions

The backend returns different response formats for the three POST operations.

| Endpoint | Backend response | Angular return type |
|---|---|---|
| AddConsultation | Plain-text message | `Observable<string>` |
| CreatePrescription | JSON numeric ID | `Observable<number>` |
| AddPrescriptionItem | Plain-text message | `Observable<string>` |

### AddConsultation

The backend returns a plain-text success message.

The service uses `{ responseType: 'text' }` to prevent Angular from attempting to parse the response as JSON.

### CreatePrescription

The backend returns the newly created prescription ID as a JSON number.

The service uses `Observable<number>`.

The component stores this ID and uses it when adding medicine items.

### AddPrescriptionItem

The backend returns a plain-text success message.

The service uses `Observable<string>` with `responseType: 'text'`.

### GetPrescriptionById

The endpoint returns a list of PrescriptionModel records. The existing array return type is retained.

## 8. Prescription Details – Backend NULL Handling Fix

### Problem

When a prescription was created, the frontend immediately called GetPrescriptionById.

However, the prescription did not yet contain any medicine items.

The stored procedure returned the prescription record with NULL values for the medicine-item columns.

The original backend code attempted to convert the nullable `item_id` directly:

`Convert.ToInt32(dr["item_id"])`

This caused:

`System.InvalidCastException: Object cannot be cast from DBNull to other types.`

The error occurred in `SelectPrescriptionByIdDB()` in DBclss.cs.

### Root Cause

The prescription and prescription-item records are separate.

A prescription can exist without any medicine items.

When the stored procedure uses a LEFT JOIN, the prescription can still be returned even when the matching item columns contain SQL NULL.

### Backend Fix

The backend method now checks nullable columns using `SqlDataReader.IsDBNull()`.

The following defaults are used:

| Column | Default when NULL |
|---|---|
| item_id | 0 |
| medicine_name | Empty string |
| dosage | Empty string |
| frequency | Empty string |
| duration | Empty string |
| instructions | Empty string |

This prevents the database reader from attempting to convert SQL NULL into a non-nullable value.

It also allows the prescription record to be returned even when no medicine items have been added.

## 9. Prescription Details – Frontend Workflow Fix

### Problem

Immediately after creating a prescription, the component called:

`this.getPrescriptionDetails(response);`

At that stage, the prescription existed, but its medicine items had not yet been added.

This triggered an unnecessary details request.

### Fix

The immediate details request was removed from the successful prescription creation callback.

The component now:

1. Stores the returned prescription ID.
2. Displays the successful creation message.
3. Displays the Add Medicine Item form.
4. Calls GetPrescriptionById after a medicine item is successfully added.

This ensures that the details request occurs at the appropriate stage of the workflow.

## 10. Routing

Two authenticated routes were added:

- `/consultations`
- `/prescriptions`

Both routes use the existing authGuard.

The components determine the logged-in role and display the corresponding functionality.

## 11. Dashboard Integration

Patient dashboard navigation includes:

- My Consultations
- My Prescriptions

Doctor dashboard navigation includes:

- Consultations
- Prescriptions

Existing dashboard functionality and routes remain unchanged.

## 12. Design Decisions

### Reusing Existing Services

The existing ConsultationService and PrescriptionService were reused instead of creating additional services.

This maintains the established service structure from Phase 12.

### Role-Based Component Behaviour

Separate doctor and patient components were not created because both roles use the same consultation and prescription resources.

Role-based conditions keep the implementation straightforward and avoid unnecessary duplication.

### Template-Driven Forms

Template-driven forms were retained because they are already used throughout MediSlotFrontend.

Reactive forms were not introduced because they are unnecessary for the current requirements.

### Existing Authentication

The existing AuthService, HTTP interceptor and authGuard were reused.

No new authentication implementation was required.

### Plain CSS

Pure CSS was used to maintain consistency with previous frontend phases.

No external UI framework was introduced.

## 13. Testing Checklist

### Consultation

- Doctor can view appointments.
- Doctor can create a consultation for an appointment.
- Patient can view consultation history.
- Consultation creation returns the expected success response.

### Prescription

- Doctor can view consultations.
- Doctor can create a prescription.
- Prescription ID is correctly received and stored.
- Add Medicine Item form appears after prescription creation.
- Doctor can add medicine items using the prescription ID.
- Prescription details are retrieved after adding medicine items.
- Patient can view prescriptions.
- Patient can view prescription medicine details.

### Backend NULL Handling

- GetPrescriptionById should return the prescription even when no medicine items exist.
- NULL medicine-item columns should not cause InvalidCastException.
- Prescriptions with medicine items should return their actual item details.

### Integration

- Plain-text responses are handled correctly.
- JSON numeric responses are handled correctly.
- Existing authentication and role-based navigation continue working.
- Angular build completes successfully.

## 14. Result

Phase 17 implements consultation and prescription management.

The prescription details workflow was also corrected to avoid requesting medicine details before items are added.

The backend prescription reader was updated to handle nullable medicine-item columns.


------------------------------------------------------------------------------------------------------------------------------------





# Phase 18 – Integration Testing and Final Improvements

## 1. Overview

Phase 18 focused on testing the MediSlot application, improving the appointment management workflow, and completing the final frontend improvements.

The frontend was integrated with the existing ASP.NET Core API without requiring additional backend changes.

## 2. Appointment Management Improvements

### 2.1 Pending Appointments

The patient and doctor dashboards now display only appointments whose status is Pending.

The Appointment Management page also displays only Pending appointments.

This keeps the main appointment pages focused on appointments that still require attention.

### 2.2 Appointment Status Updates

Doctors can update the status of pending appointments.

Available status updates:

- Accepted
- Rejected
- Completed

After a successful status update, the appointment is removed from the pending appointment list.

The updated appointment becomes available in Appointment History.

### 2.3 Appointment History

A new Appointment History page was introduced.

Route:

`/appointment-history`

The page displays all appointments whose status is not Pending.

It supports both patient and doctor roles.

It displays:

- Appointment ID
- Patient or doctor name
- Appointment date
- Appointment time
- Reason
- Current status

No additional backend endpoint was required. The existing patient and doctor appointment retrieval methods are reused.

## 3. Date Sorting

Date sorting was added to the following pages:

- Patient Dashboard
- Doctor Dashboard
- Appointment Management
- Appointment History
- Consultation Management
- Prescription Management

Two sorting options are available:

- Newest first
- Oldest first

Sorting is performed in the Angular frontend using JavaScript array sorting.

The original API response array is not modified because a copied array is sorted.

## 4. Consultation Management Improvements

The consultation page includes:

- Date sorting
- Improved empty-state message
- Clearer success and error messages
- Footer styling

The existing consultation creation and consultation retrieval API operations remain unchanged.

## 5. Prescription Management Improvements

The prescription page includes:

- Date sorting
- Improved empty-state messages
- Clearer success and error messages
- Footer styling

The existing prescription creation, medicine item addition, and prescription detail retrieval operations remain unchanged.

## 6. UI Improvements

The following common improvements were added:

- Consistent date sorting controls
- Clear empty-state messages
- Consistent success and error message styling
- Matching page footer
- Navigation links to Appointment History

Existing CSS and page layouts were preserved where possible.

## 7. Backend Impact

No backend changes were required for these improvements.

Existing API methods are reused:

- GetPatientAppointments
- GetDoctorAppointments
- GetAppointmentById
- UpdateAppointmentStatus
- GetPatientConsultations
- GetDoctorConsultations
- GetPatientPrescriptions
- GetPrescriptionById

Appointment filtering and date sorting are handled on the frontend.

## 8. Testing Checklist

### Authentication and Navigation

- [ ] Patient can access the patient dashboard.
- [ ] Doctor can access the doctor dashboard.
- [ ] Dashboard navigation links work.
- [ ] Appointment History route works.

### Appointment Management

- [ ] Patient sees only pending appointments.
- [ ] Doctor sees only pending appointments.
- [ ] Newest-first sorting works.
- [ ] Oldest-first sorting works.
- [ ] Doctor can open appointment details.
- [ ] Doctor can update appointment status.
- [ ] Updated appointment disappears from pending appointments.

### Appointment History

- [ ] Patient sees their non-pending appointments.
- [ ] Doctor sees their non-pending appointments.
- [ ] Accepted appointments appear.
- [ ] Rejected appointments appear.
- [ ] Completed appointments appear.
- [ ] Newest-first sorting works.
- [ ] Oldest-first sorting works.

### Consultations

- [ ] Doctor can create a consultation.
- [ ] Patient can view consultation history.
- [ ] Doctor can view consultation history.
- [ ] Consultation sorting works.
- [ ] Empty-state messages display correctly.

### Prescriptions

- [ ] Doctor can create a prescription.
- [ ] Doctor can add medicine items.
- [ ] Patient can view prescriptions.
- [ ] Patient can view prescription details.
- [ ] Prescription sorting works.
- [ ] Empty-state messages display correctly.

### Build Verification

- [ ] Angular production build completes successfully.
- [ ] No TypeScript compilation errors.
- [ ] No Angular template errors.
- [ ] API integration works with the backend.

## 9. Final Result

The appointment workflow is now separated into two sections:

1. Pending Appointments – appointments that still require attention.
2. Appointment History – appointments that have already received a non-pending status.

This makes the application easier to navigate and keeps the main dashboards focused on pending appointments.

All improvements were implemented on the Angular frontend without changing the existing backend API.


