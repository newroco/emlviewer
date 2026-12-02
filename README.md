# Eml Viewer
Eml Viewer is a Nextcloud app for previewing `.eml` files in a modal. It also lets you export messages as PDFs, inspect full email headers, raw message data and use a printer-friendly view.

# :zap: Requirements
This version supports Nextcloud 34 and 35 and requires 64-bit PHP 8.3–8.5 with the
`gd`, `dom`, `intl`, and `mbstring` extensions
Tidy is optional, makes html email look better if installed.
<pre>
sudo apt-get update
sudo apt-get install php-tidy
sudo apt-get install php-mbstring
sudo service apache2 reload
</pre>

# :rocket: Installation

Install Eml Viewer from the [Nextcloud App Store](https://apps.nextcloud.com/apps/emlviewer) under **Apps → Files**.

To install manually, extract a release compatible with your Nextcloud version into your server's `apps` directory. Then, as an administrator, open **Apps**, search for **Eml Viewer**, and enable it. Eml files will then open in the preview.

# :rocket: Updating

After replacing the app folder, install any new dependencies, then disable and re-enable Eml Viewer.
