# Moving greenacredesigns.co.za to Afrihost

You need an Afrihost **Linux** shared hosting package with at least one MySQL database.
The steps use cPanel names. If your account shows CWP instead, the same tools are there under slightly different names.

## The files

| File | What it is |
| --- | --- |
| `greenacre-afrihost-site.zip` | The whole website, with the contact form |
| `greenacre-enquiries.sql` | Enquiries received so far, plus the table for new ones. Private: do not share it or put it in `public_html` |

## 1. Open the control panel

Log into Afrihost ClientZone. Choose **Hosting**, then your domain, then **Website Manager**, then **Log into Website Manager**.

## 2. Create the database

1. Open **MySQL Databases**.
2. Create a database, for example `enquiries`.
3. Create a user with a strong password.
4. Add the user to the database and tick **All Privileges**.
5. Write down the full database name, the full user name and the password. cPanel adds your account name in front of both names.

## 3. Bring in the enquiries

1. Open **phpMyAdmin** and click the new database on the left.
2. Choose **Import**, pick `greenacre-enquiries.sql` and click **Go**.
3. Open the `contact_submissions` table. The old enquiries should be there.

## 4. Upload the website

1. Open **File Manager**. If `public_html` already holds an older website, rename that folder to `public_html_old` and create a new empty `public_html`.
2. Go to your **home folder**, the one that contains `public_html`. Upload `greenacre-afrihost-site.zip` there and choose **Extract**.
3. Check that `greenacre-config.php` sits **next to** `public_html`, not inside it.
4. Edit `greenacre-config.php`. Fill in the database name, user and password from step 2 and save.
5. Delete the zip file.

The file `.htaccess` inside `public_html` is hidden by default. In File Manager choose **Settings**, then **Show Hidden Files** to see it. The pages do not open without it.

## 5. Switch the domain over

Do this at a quiet time. The website address changes, but email must not.

1. Note the server IP address shown in cPanel.
2. In ClientZone open **Hosting**, your domain, **Hosting Settings**, **DNS Editor**.
3. Write down the current values first. To undo the move, put them back.
4. Change the **A** records for `greenacredesigns.co.za` and `www` to the IP address from cPanel. They currently point to `185.158.133.1`.
5. Do **not** change the MX, TXT or NS records. Those run your email.

It can take a few hours for everyone to see the new site.

## 6. Turn on the padlock

1. In cPanel open **SSL/TLS Status** and run **AutoSSL**, or ask Afrihost to add the free certificate.
2. When `https://greenacredesigns.co.za` opens without a warning, edit `public_html/.htaccess` and remove the `#` from the three lines marked there.

## 7. Test

1. Open the home page, a project page and the contact page.
2. Send a test enquiry.
3. Check that it appears in phpMyAdmin and that the email reaches info@greenacredesigns.co.za. Look in spam too.

If the form shows an error, the reason is in the `error_log` file in `public_html/api`, or under **Errors** in cPanel. A wrong database name or password in `greenacre-config.php` is the usual cause.

If the enquiry is saved but no email arrives, ask Afrihost whether PHP `mail()` is allowed on your package.

## 8. Collect the last enquiries, then close the old site

Anyone who used the old site after `greenacre-enquiries.sql` was made is not in that file. Once the new site is live, get a fresh copy from Lovable and import it the same way. Enquiries already there are skipped.

Only then unpublish the Lovable site.

## Changing the site later

The pages in `public_html` are finished files. To change them, a developer edits the code in the GitHub repository, runs `npm install` and `npm run build:afrihost`, and uploads `dist/afrihost/public_html` again. `greenacre-config.php` and the database stay as they are.
