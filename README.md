# ISU School Street Food Pantry Web Application

## Supabase Set Up
### The Database
The applications database is contained in a organization and project in Supabase for team and overall access control and possible billing in the future. Most of the work will be inside of the project for now.
> Organization Name: ISU SSFP Web App
>
> Project Name: Food-Pantry-Web-App

The project currently holds one table for general accounts with the following schema.
   ```SQL
   create table public."General Users" ( 
   id uuid not null default gen_random_uuid (), 
   first_name text null, 
   last_name text null, 
   email text null, 
   preferred_selection text null, 
   phone_number text null, 
   auth_user_id uuid not null, 
   constraint "General Users_pkey" primary key (id), 
   constraint "General Users_auth_user_id_key" unique (auth_user_id), 
   constraint "General Users_email_key" unique (email), 
   constraint "General Users_auth_user_id_fkey" foreign KEY (auth_user_id) references auth. users (id) 
   ) 
   TABLESPACE pg_default;       
   ```

Note: The "id" column generates a unique ID for the account which stores name, phone number, contact preference, and other profile details. This identifies the profile and is the primary key of the general users table. 

Note: The "auth_user_id" column is from Supabase and holds the login email and securely managed password information. This connects the profile to its login and is a foreign key in the general users table. 

The following rules ensure that each general account belongs to exactly one login and each login can have at most one general account.
- Foreign key: AUTH-123 must already exist in auth.users.id. The database rejects a profile  referencing a nonexistent login. 
- Unique: another general profile cannot use that same Auth ID. 
- Not null: every general profile must have an Auth ID. 

### The Environment 
The following steps will provide instruction on how to set up a coding environment to be able to use Supabase locally and host the database. These instructions were created with the assumption that Node.js and Express were already downloaded.

1. Install Supabases CLI command line tool.
   ```powershell
   npm install supabase --save-dev
   ```
   
2. Install Supabase.
   ```powershell
   npm install @supabase/supabase-js
   ```

3. Create a .env file and add the Supabase project URL and publishable API key to it. Make sure to include the .env file in the gitignore file.

   .env file
   ```
   SUPABASE_URL = {put url here}
   SUPABASE_PUBLISHABLE_KEY = {put key here}
   ```
   gitignore file
   ```
   .env
   .env.*
   !.env.example   
   ```

---

## Helpful Information
### Commands
1. Enter a folder in the terminal.

   ```powershell
   cd .\folder-name
   ```

2. Open Ubuntu from PowerShell.

   ```powershell
   wsl -d Ubuntu
   ```

3. Start the backend.

   ```powershell
   node --env-file=.env index.js
   ```

4. Check for JavaScript errors without starting the server or involving the database.
   ```powershell
   node --check filename
   ```

 ### Documentation
Supabase Documentation: [Supabase JavaScript Client Library](https://supabase.com/docs/reference/javascript/introduction "Supabase JavaScript Client Library")

---
