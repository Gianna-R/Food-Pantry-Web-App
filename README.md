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

## Running the Code
These instructions are for running the code in its current working setup. As of right now the Express backend runs on port 3000, the React frontend runs on port 5173, and the Supabase database is hosted online.

**1. Start the backend in Terminal 1**

   Open a powershell terminal, set it to the folder that the backend code is stored in, and run the file.
   ```powershell
   cd "\\wsl.localhost\Ubuntu\home\gianna\Food Pantry Web App\Food-Pantry-Web-App"
   node --env-file=.env index.js
   ```
   Look for "Application running on port 300" in this terminal to tell if it ran successfully. After you get this message, leave the terminal open.

**2. Start the backend in Terminal 2**

   Open a second powershell terminal, set it to the folder that contains the fronted code, and run the file.
   ```powershell
   cd "C:\Users\Gianna\food-pantry-frontend-test"
   npm run dev
   ```
   Look for "VITE ... ready" and a URL (usually http://localhost:5173/) to tell if ir ran successfully. Leave this terminal open and click on the link that provided.

**3. Submit a form in the browser**

   Use a distinct name and a fresh email that you can check and fill in the rest of the form. Then click "Create Account" once. The browser should now show instructions to check your email and terminal 1 should print "General account data received: " followed by the sample data that you entered. This tells you that the request has successfully traveled from the frontend to the backend.

**4. Check the Users and General Users tables**

   Open the Food-Pantry-Web-App project in the Supabase dashboard. Go to Authentication -> Users and this table should have the email and copy the Auth user's id. Go to Table Editor -> General Users and this Table should have all of the information you entered into the form in their respective columns. The auth_user_id in this table should be the same as the id in the first table. This tells you that each end of the project worked successfully.

**5. Check the email confirmation**

   A trigger creates the profile at signup which is why the information is in the database before clicking the link in the confirmation email. To test the link in the email, click it and it should open a page that says "Hello World!" (this destination can be changed in our projects configured site URL). Check the users confirmation status in the Users table to see if the email confirmation was successful.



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

 ### Documentation Used in Backend Development
Supabase Documentation: [Supabase JavaScript Client Library](https://supabase.com/docs/reference/javascript/introduction "Supabase JavaScript Client Library")

PostgreSQL Documentation: [PostgreSQL 18.7 Documentation](https://www.postgresql.org/docs/current/ "PostgreSQL 18.7")

Express API Documentation: [Express API Documentation](https://expressjs.com/en/5x/api/ "Express API")

MDN JavaScript Documentation: [MDN JavaScript Documentation](https://developer.mozilla.org/en-US/docs/Web/JavaScript "MDN JavaScript")

---

