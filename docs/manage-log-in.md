## Installing and Configuring the Command Line Interface
The command line interface, datasphere must be installed and configured before you can use it to access your SAP Datasphere
tenant.
The following pages help you get started:
To use datasphere, you must install it (see Install or Update the SAP Datasphere Command Line Interface).
We recommend that you log in via an OAuth client (see Log into the Command Line Interface via an OAuth Client).
To simplify issuing commands, you can set the host value to identify the SAP Datasphere tenant you are currently working
with (see Set a Host Value to Identify Your SAP Datasphere Tenant).
In addition to the command-specific options listed, there are general options that can be used with any command (see
Miscellaneous Options and Commands).
API Rate Limiting
Authenticated requests are associated either with the authenticated username, tenant ID or with the OAuth client ID.
Unauthenticated requests are associated with the originating IP address, and not the user.
Requests are limited to approximately 300 per user per minute. If you exceed the limit, you will receive the HTTP 429 Too Many
Requests response status code and can review the following request response headers for further information:
X-Ratelimit-Limit - Rate limit per user per minute.
X-Ratelimit-Remaining - Remaining number of requests for the current timeframe for the current user.
X-Ratelimit-Reset - Time in seconds until the rate limit is reset to the defined limit.
Retry-After - Time in seconds the user agent should wait before making a follow-up request.
Install or Update the SAP Datasphere Command Line Interface
The SAP Datasphere command line interface (datasphere) is a Node.js package that you download using the Node Package
## Manager (npm).
## Context
datasphere is listed on https://www.npmjs.com/ at https://www.npmjs.com/package/@sap/datasphere-cli.
## Prerequisites
You have installed the following on your system:
##  Note
The SAP Datasphere command line interface module has been renamed from dwc to datasphere. The command dwc has
been decommissioned at the end of 2023: please use the new datasphere command instead. For more information, see
https://www.npmjs.com/package/@sap/datasphere-cli.
## 3/25/26, 7:59 AM
2This is custom documentation. For more information, please visit SAP Help Portal.

Node.js version >= 20 and <=24
npm version >= 8 and <=11
npm is distributed with Node.js. Therefore, when you download Node.js, npm is automatically installed. To download the
Node.js installer, see nodejs.org.
You can test if Node.js and npm are installed on your system by executing the following commands:
node -v
npm -v
If Node.js and npm are already installed, then their current versions will appear. If you receive an error, you have not installed
them yet.
## Procedure
- Run the following command:
- Test if the installation was successful by running the following command:
- Log into the Command Line Interface via an OAuth Client.
Set a Host Value to Identify Your SAP Datasphere Tenant
If you specify the url to your SAP Datasphere tenant with the host set command, you can issue any number of other commands
without the need to include the --host option.
To specify the url to your SAP Datasphere tenant, enter:
To display the stored url, enter:
To delete the stored url, enter:
npm install -g @sap/datasphere-cli
##  Note
To update datasphere to the latest version at any time, you just need to run npm install -g
@sap/datasphere-cli again.
datasphere --version
##  Note
The SAP Datasphere command line interface module has been renamed from dwc to datasphere. The command dwc has
been decommissioned at the end of 2023: please use the new datasphere command instead. For more information, see
https://www.npmjs.com/package/@sap/datasphere-cli.
datasphere config host set <url>
datasphere config host show
## 3/25/26, 7:59 AM
3This is custom documentation. For more information, please visit SAP Help Portal.

Log into the Command Line Interface via an OAuth Client
If an administrator has created an OAuth client (with Purpose set to Interactive Usage or Technical User) for datasphere
command line interface users to log into, there are several methods for accessing it.
This topic contains the following sections:
Log in by Passing OAuth Client Information as Options
Log in by Passing OAuth Client Information in an Options File
Run Commands Without a Login by Passing Tokens in a Secrets File
Log Into and Switch Between Multiple SAP Datasphere Tenants
Log Out from the Command Line Interface via an Oauth Client
## Troubleshoot Login Issues
datasphere config host clean
##  Note
When working with the command line interface, you must have access to one of the following types of OAuth client:
Interactive Usage (see Create an OAuth2.0 Client with an Interactive Usage Purpose) - All commands listed in this
guide.
Technical User (see Create an OAuth2.0 Client with a Technical User Purpose) - The following commands only can also
be used with a Technical User OAuth client:
marketplace (see Manage the Data Marketplace via the Command Line)
tasks (see Running and Managing Tasks via the Command Line).
objects (see Managing Modeling Objects via the Command Line).
configuration certificates (see Managing TLS Server Certificates via the Command Line).
spaces connections (see Managing Connections via the Command Line).
##  Note
It's not supported to use a technical user via the CLI (Command Line Interface) to start task chains containing
SAP BW bridge process chains.
##  Note
See the following blogs for more information about working with the command line interface and OAuth:
@sap/datasphere-cli: Getting Rid of Passcodes Thanks to OAuth Client Support (published September 2022)
FAQ and Troubleshooting Guide for @sap/datasphere-cli (published June 2023)
##  Note
## 3/25/26, 7:59 AM
4This is custom documentation. For more information, please visit SAP Help Portal.

Log in by Passing OAuth Client Information as Options
You can log in by passing the OAuth client information as options on the command line.
To log in, enter the following command and press Return:
Complete the parameters as follows:
ParameterDescription
--client-id "<id>"Enter the OAuth Client ID provided by your administrator.
## --client-secret "
## <secret>"
Enter the Secret provided by your administrator.
## --authorization-url "
## <url>"
[optional] Enter the Authorization URL provided by your administrator.
--token-url "<url>"[optional] Enter the Token URL provided by your administrator.
The SAP Datasphere command line interface module has been renamed from dwc to datasphere. The command dwc has
been decommissioned at the end of 2023: please use the new datasphere command instead. For more information, see
https://www.npmjs.com/package/@sap/datasphere-cli.
##  Note
You must have write access to the CLI installation folder.
datasphere login
## --client-id "<id>"
## --client-secret "<secret>"
## --authorization-url "<url>"
## --token-url "<url>"
## --host "<url>"
## --browser "<browser-name>"
## --authorization-flow "<flow>"

##  Note
If you’ve logged in with an OAuth client with Purpose set to Interactive Usage, you will be directed to log in with your SAP
Datasphere username and password in a browser window once at the beginning of your OAuth session to determine your space
permissions.
##  Note
In certain environments, including macOS, you must encode the client ID as a URI when passing
it as a parameter.
##  Note
In certain environments, including macOS, you must encode the secrets as a URI when passing
it as a parameter.
## 3/25/26, 7:59 AM
5This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--host "<url>"Enter the URL of your SAP Datasphere tenant. You can copy the URL of any page in your tenant.
Alternatively, set a host value (see Set a Host Value to Identify Your SAP Datasphere Tenant).
## --browser "<browser-
name>"
[optional] Enter your <browser-name>, if you are not using Google Chrome, from among the following,
to specify which browser to open to obtain privileges and space permissions:
chrome (default)
edge
firefox
## --authorization-flow "
## <flow>"
[optional] Enter the appropriate authorization flow for your OAuth client:
authorization_code (default) - Interactive Usage purpose (see Create an OAuth2.0 Client
with an Interactive Usage Purpose)
client_credentials - Technical User purpose (see Create an OAuth2.0 Client with a
## Technical User Purpose)
Log in by Passing OAuth Client Information in an Options File
You can log in more securely by passing the OAuth client information in an options file instead of on the command line.
To log in, enter the following command and press Return:
Complete the parameters as follows:
ParameterDescription
## --options-file
## <file>.json
Enter a path to a .json file containing the basic OAuth and other login options:
##  Note
You must have write access to the CLI installation folder.
datasphere login
## --options-file <file>.json
##  Note
If you’ve logged in with an OAuth client with Purpose set to Interactive Usage, you will be directed to log in with your SAP
Datasphere username and password in a browser window once at the beginning of your OAuth session to determine your space
permissions.
## {
## "client-id": "<client-id>",
## "client-secret": "<client-secret>",
## "authorization-url": "<authorization-url>",
## "token-url": "<token-url>",
## "host": "<url>",
## "browser": "<browser-name>",
## 3/25/26, 7:59 AM
6This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
Run Commands Without a Login by Passing Tokens in a Secrets File
You can avoid running a login command (and entering your SAP Datasphere username and password) at the beginning of each
OAuth session by extracting the personal access and refresh tokens and passing them either as options or in a secrets file.
To extract your tokens, log into datasphere as usual, and then enter the following command and press Return:
Example output:
Then copy the values for access_token and refresh_token. You can pass these values either as options on the command
line or in a secrets file.
Having extracted your tokens, you no longer need to log in at the beginning of your session and can pass your tokens in a secrets
file with any command.
For example, the following command, to read a space, can be run without having logged in beforehand:
Where the <secrets-file>.json contains the following options:
## "authorization-flow": "<flow>"
## }
datasphere config secrets show
$ datasphere config secrets show
## [
## {
## "id": 0,
## "client_id": "sb-0d85e619...",
## "client_secret": "1dcc0522-...",
"tenantUrl": "https://somehost.eu10.cloud.sap",
## ...
## },
## {
## "id": 1,
## "client_id": "sb-0d85e619...",
## "client_secret": "1dcc0522-...",
"tenantUrl": "https://somehost.us10.cloud.sap",
## ...
## }
## ]
##  Note
Your access and refresh tokens are valid for 720 hours (30 days).
datasphere spaces read --space My_SPACE --secrets-file <secrets-file>.json
## 3/25/26, 7:59 AM
7This is custom documentation. For more information, please visit SAP Help Portal.

Log Into and Switch Between Multiple SAP Datasphere Tenants
You can log into multiple SAP Datasphere tenants one after the other and then switch between them by changing the --host
option as necessary.
For example, you can log into your development SAP Datasphere tenant by entering:
Then log into your production SAP Datasphere tenant by entering:
You are now logged into both the dev and prod tenants, but currently connected to the https://my-datasphere-prod and
any commands you enter will be applied to this tenant.
To connect to the development tenant, enter:
You are now connected to the https://my-datasphere-dev tenant, and any commands you enter will be applied to this
tenant.
If at any point you are unsure which tenant you are currently connected to, you can enter:
Log Out from the Command Line Interface via an Oauth Client
To log out from an account, use the datasphere logout command: this command allows you to optionally specify the ID of the
login/secrets to remove using the option --login-id <id>.
To log out, enter the following command and press Return:
## {
## "client_id": "<client-id>",
## "client_secret": "<client-secret>",
## "authorization_url": "<authorization-url>",
## "token_url": "<token-url>",
## "access_token": "<access-token>",
## "refresh_token": "<refresh-token>"},
## "host": "<url>",
## "browser": "<browser-name>",
## "authorization_flow": "<flow>"
##  Note
Secrets files use versions of the options with underscores instead of hyphens.
datasphere login --secrets-file dev-secrets.json --host https://my-datasphere-dev
datasphere login --secrets-file prod-secrets.json --host https://my-datasphere-prod
datasphere config host set https://my-datasphere-dev
datasphere config host show
## 3/25/26, 7:59 AM
8This is custom documentation. For more information, please visit SAP Help Portal.

By default, when you omit the option --login-id <id> the login/secrets with ID 0 are removed.
ParameterDescription
--login-id <id>Optional: specifies the login ID (choices: "0", default: "0").
## Troubleshoot Login Issues
You might encounter login issues when accessing SAP Datasphere via the command line, even though you are able to log into your
tenant via your Web browser.
This is commonly due to missing, expired or otherwise invalid certificates in your Node.js trust store.
To debug certificate issues, you can use the following OpenSSL or curl commands:
To temporarily disable certificate validation use:
Common fixes for these issues include:
Add your company’s CA certificate (or other missing or expired certificates) to your Node.js trust store.
Contact your administrator to see if other proxy methods are available in your environment.
For further information, see the following blog: FAQ and Troubleshooting Guide for @sap/datasphere-cli.
Miscellaneous Options and Commands
Only command-specific options are displayed in the SAP Datasphere command line interface. The remaining general options are
listed here.
This topic contains the following sections:
datasphere logout
## --login-id <id>
openssl s_client -connect <tenant_url>:443 -showcerts

curl -vI <tenant_url>

curl --verbose --cacert /etc/ssl/certs/ca-certificates.crt <tenant_url>

js process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
##  Note
This setting should only be used for debugging and should not be used in productive environments.
## 3/25/26, 7:59 AM
9This is custom documentation. For more information, please visit SAP Help Portal.

## General Options
OAuth Options
## Passcode Option
## Configuration Options
## General Options
OptionDescription
--host "<url>"Enter the URL of your SAP Datasphere tenant. You can copy the URL of any page in your tenant.
Alternatively, set a host value (see Set a Host Value to Identify Your SAP Datasphere Tenant).
## --options-file
## <file>.json
[optional] Enter a path to a .json file containing all of some of your datasphere options, listed
using the full option names.
--output <file>.json[optional] Enter a path to a .json file to write the output to.
If you do not include this option, the output will be printed to the command line.
--no-pretty[optional] Don't pretty-print the output.
--verbose.json [optional] Print detailed log information to the console.
--tls-version <version>[optional] Set the TLS (Transport Layer Security) protocol to version TLS 1.2 instead of the default
value TLS 1.3.
Possible values: TLSv1.3 or TLSv1.2.
If the request from the command line fails with the version TLS 1.3 because of a wrong protocol error,
the command line has a fallback mechanism to automatically retry the same call with the version TLS
## 1.2.
OAuth Options
These options allow you to log in and work with an OAuth client:
OptionDescription
--client-id "<id>"Enter the OAuth Client ID provided by your administrator.
##  Note
In certain environments, including macOS, you must encode the client ID as a URI when passing
it as a parameter.
## 3/25/26, 7:59 AM
10This is custom documentation. For more information, please visit SAP Help Portal.

OptionDescription
## --options-file
## <file>.json
[optional] Enter a path to a .json file containing the basic OAuth options:
## --secrets-file
## <file>.json
[optional] Enter a path to a .json file containing the extended OAuth options, including the extracted
tokens:
Passing this file with the tokens allows you to run any command without having first to log in.
## --access-token "
## <token>"
[optional] Enter the access token for interactive oauth session authentication.
## --refresh-token "
## <token>"
[optional] Refresh the access token for interactive oauth session authentication.
--code "<code>"[optional] Enter the code for oauth token retrieval.
--token-url "<url>"[optional] Enter the Token URL provided by your administrator.
## --authorization-url "
## <url>"
[optional] Enter the Authorization URL provided by your administrator.
## --browser "<browser-
name>"
[optional] Enter your <browser-name>, if you are not using Google Chrome, from among the following,
to specify which browser to open to obtain privileges and space permissions:
chrome (default)
edge
firefox
## --authorization-flow "
## <flow>"
[optional] Enter the appropriate authorization flow for your OAuth client:
authorization_code (default) - Interactive Usage purpose (see Create an OAuth2.0 Client
with an Interactive Usage Purpose)
## {
## "client-id": "<client-id>",
## "client-secret": "<client-secret>",
## "authorization-url": "<authorization-url>",
## "token-url": "<token-url>",
## "host": "<url>",
## "browser": "<browser-name>",
## "authorization-flow": "<flow>"
## }
## {
## "client_id": "<client-id>",
## "client_secret": "<client-secret>",
## "authorization_url": "<authorization-url>",
## "token_url": "<token-url>",
## "access_token": "<access-token>",
## "refresh_token": "<refresh-token>"},
## "host": "<url>",
## "browser": "<browser-name>",
## "authorization_flow": "<flow>"
##  Note
Secrets files use versions of the options with underscores instead of hyphens.
## 3/25/26, 7:59 AM
11This is custom documentation. For more information, please visit SAP Help Portal.

OptionDescription
client_credentials - Technical User purpose (see Create an OAuth2.0 Client with a
## Technical User Purpose)
## --expires-in "
## <expires>"
[optional] Enter the date when the interactive oauth session authentication expires.
See also Log into the Command Line Interface via an OAuth Client.
## Passcode Option
This option lets you request a passcode for running a command:
OptionDescription
--passcode <code>[optional] If you are not logged into an OAuth client, you must provide a passcode that you have
obtained from your SAP Datasphere tenant.
You can include a passcode with your command using the --passcode parameter. If you do not
include the --passcode parameter, datasphere will prompt you to obtain a passcode:
- Enter y and datasphere will open the passcode page for your tenant.
- If you are not already logged in, you must enter your username and password.
- When you arrive at the passcode page, copy the temporary authentication code and paste it
into the command line.
## Configuration Options
The config category contains commands for configuring datasphere:
CommandDescription
cacheWork with the local CLI cache.
hostConfigure host properties.
passcode-url [option]Display the passcode URL.
secretsWork with the locally stored secrets.
help [command]Display help for command.
The following sub-commands are available:
CommandDescription
datasphere config cache init --host "<url>"Download the file of available datasphere commands from the
SAP Datasphere instance.
##  Note
If you are not logged into an OAuth client, you must enter a new passcode for each command that
you issue with datasphere.
## 3/25/26, 7:59 AM
12This is custom documentation. For more information, please visit SAP Help Portal.

CommandDescription
datasphere config cache cleanDelete the local file of available datasphere commands.
datasphere --versionDisplay the version of datasphere.
datasphere <command> --help --host "<url>"Display help for the specified datasphere command.
datasphere config secrets showDisplay the parameters for the OAuth client you are logged into.
datasphere config secrets check --secrets-file
## <file.json>
Check the validity of the contents of the secrets file.
datasphere config passcode-url --host "<url>"Display the passcode url for the SAP Datasphere server.
## 3/25/26, 7:59 AM
13This is custom documentation. For more information, please visit SAP Help Portal.