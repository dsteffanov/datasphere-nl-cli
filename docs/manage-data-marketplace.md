

## Manage the Data Marketplace via the Command Line
Users with a modeler role can use the datasphere command line interface to manage the Data Marketplace.
ObjectsCommand
Data Marketplace data providersdatasphere marketplace providers
See Manage Data Marketplace Data Providers via the Command
## Line.
Data Marketplace data productsdatasphere marketplace products or datasphere
marketplace products-by-provider
See Manage Data Marketplace Data Products via the Command
## Line.
Data Marketplace licencesdatasphere marketplace licenses-by-provider
See Manage Data Marketplace Licenses via the Command Line.
Data Marketplace data product releasesdatasphere marketplace releases
See Manage Data Marketplace Releases via the Command Line.
Data Marketplace contextsdatasphere marketplace contexts-by-provider
See Manage Data Marketplace Contexts via the Command Line.
Manage Data Marketplace Data Providers via the Command Line
You can use the SAP Datasphere command line interface, datasphere, to manage Data Marketplace data providers, including
batch updating properties such as contact email addresses or visibility. You can also list all data providers that a user has access
to.
This topic contains the following sections:
datasphere marketplace providers list
datasphere marketplace providers read
datasphere marketplace providers create
datasphere marketplace providers overwrite
datasphere marketplace providers update
## Prerequisites
To manage data providers on the command line, you must have a scoped role that grants you access to a space with the following
privileges:
Data Warehouse General (-R------) - To access SAP Datasphere.
Data Warehouse Data Builder (CRUD----) - To create, edit and delete data providers.
## 3/25/26, 8:00 AM
2This is custom documentation. For more information, please visit SAP Help Portal.

Spaces (-RU-----) - To modify the space properties.
The DW Space Administrator role template, for example, grants these privileges.For more information, see Privileges and
Permissions and Standard Roles Delivered with SAP Datasphere.
You must, in addition:
Install the datasphere command line interface (see Install or Update the SAP Datasphere Command Line Interface).
Log in to your SAP Datasphere tenant (see Log into the Command Line Interface via an OAuth Client).
To browse the available commands, enter the following and press Return:
To get access to a data provider the user needs to be member of the data provider profile. If a contentAggregatorID is given
as parameter, only data provider profiles that are managed by that content aggregator are returned.
datasphere marketplace providers list
Returns a simplified list of all data providers that the current user has access to.
If you want a detailed representation of a certain data provider, use the read command.
ParameterDescription
--accept <accept>Format to return the content in.
## Choices:
application/vnd.sap.marketplace.providers.list+json
## (default)
application/vnd.sap.marketplace.providers.details+json
datasphere marketplace providers read
Reads the metadata of a certain data provider after specifying its UUID or its content aggregator UUID.
Complete the parameters as follows:
datasphere marketplace providers create
ParameterDescription
--provider-identifier <provider-identifier>Provider identifier.
You can either:
datasphere marketplace providers
datasphere marketplace providers list
datasphere marketplace providers read
## 3/25/26, 8:00 AM
3This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace providers create
Creates a new data provider or a new managed data provider (managed by a content aggregator) based on a configuration
following the data provider definition file format and stored as a .json file. See The Data Provider Definition File Format for more
information.
Specify the full path to the input .json file, for example C:\temp\mydataproviderdefintion.json.
To create a managed data provider specify the contentAggregatorID in the request body.
ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing your data
provider definition.
--input <input>Specifies input as string to use for the command (optional).
datasphere marketplace providers overwrite
ParameterOverwrites all properties of the specified data provider with the
provided data inDescription
--file-path <path>Enter a path to a file with a .json extension containing your data
provider definition.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
datasphere marketplace providers create
##  Note
Managed providers can only be created if you are a member of the assigned content aggregator profile.
datasphere marketplace providers overwrite
##  Note
If you want to update specific properties only, use the update command.
## 3/25/26, 8:00 AM
4This is custom documentation. For more information, please visit SAP Help Portal.

ParameterOverwrites all properties of the specified data provider with the
provided data inDescription
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--input <input>Specifies input as string to use for the command (optional).
datasphere marketplace providers update
Updates only selected properties of the specified data provider which are defined in the provided data provider definition file.
ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing your data
provider definition.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--input <input>Specifies input as string to use for the command (optional).
datasphere marketplace providers keys generate
Generates activation keys for a specified data provider.
ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing the keys.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
datasphere marketplace providers update
datasphere marketplace providers keys generate
## 3/25/26, 8:00 AM
5This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--input <input>Specifies input as string to use for the command (optional).
datasphere marketplace providers keys list
Returns a list of all the existing activation keys for a specified data provider.
ParameterDescription
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace providers keys delete
Deletes activation keys for a specified data provider.
ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing the keys.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
datasphere marketplace providers keys list
datasphere marketplace providers keys delete
## 3/25/26, 8:00 AM
6This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--input <input>Specifies input as string to use for the command (optional).
## The Data Provider Definition File Format
The properties of a data provider definition are set and retrieved in the data provider definition file format and stored as a .json file.
A data provider definition file must not exceed 25MB, and can contain the following information:
## Data Provider Properties
Users with the DW Modeler role can create data providers and set any data provider properties (see Manage Data Marketplace
Data Providers via the Command Line) using the following syntax:
##  Sample Code
## {
## "name": "<string>",
"contentAggregatorProviderID": "<string>",
## "logo": "<object>",
## "description": "<string>",
"homepageUrl": "<string>",
"linkedinUrl": "<string>",
"regionalCoverages": [
## "<string>",
## "<string>", ...
## ],
"dataCategories": [
## "<string>",
## "<string>", ...
## ],
## "industries": [
## "<string>",
## "<string>", ...
## ],
"sapApplications": [
## "<string>",
## "<string>", ...
## ],
"contactEmail": "<string>",
"sapEmail": "<string>",
## "country_code": "<contry_code>",
"zipCode": "<string>",
## "city": "<string>",
## 3/25/26, 8:00 AM
7This is custom documentation. For more information, please visit SAP Help Portal.

Parameters are set as follows:
Technical ParameterMapped Name of Data Provider Profile
Parameter used in Data Sharing Cockpit
## Description
<name>NameThe name of the data provider.
<logo>Company LogoThe logo of the data provider company.
It must be delivered as an object with
maximum 5000 characters, Base64
encoded.
The following mime-types are supported:
bmp, svg+xml, gif, jpeg, png, tiff
<description>DescriptionShare some information about the data
provider: the products you offer, your claim
and your vision.
<homepageUrl>Homepage URLThe URL of the data provider's homepage.
<linkedinUrl>LinkedInThe URL to the data provider's LinkedIn
profile.
<regionalCoverages>Regional CoverageString values for each region the data is
applicable to. Multiple values can be
specified.
## [ Global, Europe, North
## America, South America, Central
## America, Asia, Africa,
## Afghanistan, Aland Islands,
## Albania, Algeria, American
## Samoa, Andorra, Angola,
## Anguilla, Antarctica, Antigua
and Barbuda, Argentina,
## Armenia, Aruba, Australia,
## Austria, Azerbaijan, Bahamas,
## Bahrain, Bangladesh, Barbados,
## Belarus, Belgium, Belize,
## Benin, Bermuda, Bhutan,
## Bolivia, Bonaire, Sint
Eustatius and Saba, Bosnia and
## Herzegovina, Botswana, Bouvet
## Island, Brazil, British Indian
## Ocean Territory, Brunei
## "address1": "<string>",
## "address2": "<string>",
"phoneNumber": "<string>",
## "shipments": [
"Direct|External|OpenSql"
## ],
"marketplaceVisibilities": [
## "public|private|internal"
## ]
## }
## 3/25/26, 8:00 AM
8This is custom documentation. For more information, please visit SAP Help Portal.

Technical ParameterMapped Name of Data Provider Profile
Parameter used in Data Sharing Cockpit
## Description
## Darussalam, Bulgaria, Burkina
## Faso, Burundi, Cambodia,
## Cameroon, Canada, Cape Verde,
## Cayman Islands, Central African
## Republic, Chad, Chile, China,
## Christmas Island, Cocos
(Keeling) Islands, Colombia,
## Comoros, Congo, Congo, The
Democratic Republic of, Cook
## Islands, Costa Rica, Cote
d'Ivoire, Croatia, Cuba,
CuraÃ§ao, Cyprus, Czechia,
## Denmark, Djibouti, Dominica,
## Dominican Republic, Egypt, El
## Salvador, Equatorial Guinea,
## Eritrea, Estonia, Ethiopia,
Falkland Islands (Malvinas),
## Faroe Islands, Fiji, Finland,
## France, French Guiana, French
## Polynesia, French Southern
## Territories, Gabon, Gambia,
## Georgia, Germany, Ghana,
## Gibraltar, Greece, Greenland,
## Grenada, Guadeloupe, Guam,
## Guatemala, Guernsey, Guinea,
Guinea-Bissau, Guyana, Haiti,
Heard and Mc Donald Islands,
Holy See (Vatican City State),
## Honduras, Hong Kong, Hungary,
## Iceland, India, Indonesia,
Iran, Islamic Republic of,
Iraq, Ireland, Isle of Man,
## Israel, Italy, Jamaica, Japan,
## Jersey, Jordan, Kazakstan,
## Kenya, Kiribati, Korea,
## Democratic People's Republic
of, Korea, Republic of, Kosovo
(temporary code), Kuwait,
## Kyrgyzstan, Lao, People's
## Democratic Republic, Latvia,
## Lebanon, Lesotho, Liberia,
## Libyan Arab Jamahiriya,
## Liechtenstein, Lithuania,
## Luxembourg, Macao, Macedonia,
## Madagascar, Malawi, Malaysia,
## Maldives, Mali, Malta, Marshall
## Islands, Martinique,
## Mauritania, Mauritius, Mayotte,
## Mexico, Micronesia, Federated
States of, Moldova, Republic
of, Monaco, Mongolia,
## Montenegro, Montserrat,
## Morocco, Mozambique, Myanmar,
## Namibia, Nauru, Nepal,
## Netherlands, Netherlands
## 3/25/26, 8:00 AM
9This is custom documentation. For more information, please visit SAP Help Portal.

Technical ParameterMapped Name of Data Provider Profile
Parameter used in Data Sharing Cockpit
## Description
## Antilles, New Caledonia, New
## Zealand, Nicaragua, Niger,
## Nigeria, Niue, Norfolk Island,
## Northern Mariana Islands,
## Norway, Oman, Pakistan, Palau,
## Palestinian Territory,
## Occupied, Panama, Papua New
## Guinea, Paraguay, Peru,
## Philippines, Pitcairn, Poland,
## Portugal, Puerto Rico, Qatar,
Republic of Serbia, Reunion,
## Romania, Russia Federation,
Rwanda, Saint BarthŽlemy, Saint
## Helena, Saint Kitts & Nevis,
## Saint Lucia, Saint Martin,
Saint Pierre and Miquelon,
Saint Vincent and the
## Grenadines, Samoa, San Marino,
Sao Tome and Principe, Saudi
Arabia, Senegal, Serbia and
## Montenegro, Seychelles, Sierra
## Leone, Singapore, Sint Maarten,
## Slovakia, Slovenia, Solomon
## Islands, Somalia, South Africa,
## South Georgia & The South
## Sandwich Islands, South Sudan,
## Spain, Sri Lanka, Sudan,
Suriname, Svalbard and Jan
## Mayen, Swaziland, Sweden,
## Switzerland, Syrian Arab
Republic, Taiwan, Province of
## China, Tajikistan, Tanzania,
United Republic of, Thailand,
Timor-Leste, Togo, Tokelau,
Tonga, Trinidad and Tobago,
## Tunisia, Turkey, Turkish Rep N
Cyprus, Turkmenistan, Turks and
## Caicos Islands, Tuvalu, Uganda,
## Ukraine, United Arab Emirates,
## United Kingdom, United States,
## United States Minor Outlying
## Islands, Uruguay, Uzbekistan,
## Vanuatu, Venezuela, Vietnam,
## Virgin Islands, British, Virgin
Islands, U.S., Wallis and
## Futuna, Western Sahara, Yemen,
## Zambia, Zimbabwe ]
<dataCategories>Data CategoryCoded values for each data category.
Multiple values can be specified.
## [ C001 - Benchmarking Data,
## C011 - Company Data, C021 -
## Countries, Regions & Cities
## Data, C031 - Culture & Sports
## Data, C041 - Environmental &
## 3/25/26, 8:00 AM
10This is custom documentation. For more information, please visit SAP Help Portal.

Technical ParameterMapped Name of Data Provider Profile
Parameter used in Data Sharing Cockpit
## Description
## Weather Data, C051 - Finance &
## Economy Data, C061 - Geospatial
## Data, C071 - Health Data, C081
## - Hospitality, Travel & Tourism
Data, C091 - Industry-Specific
## Data, C101 - Innovation & Trend
## Data, C111 - Legal & Justice
## Data, C121 - Market & Consumer
## Data, C131 - Media &
## Entertainment Data, C141 -
## Mobility Data, C151 - Natural
## Resources & Energy Data, C161 -
## Political Data, C171 - Product
## & Services Data, C181 - Public
## Sector & Society Data, C191 -
## Science & Technology Data, C201
## - Social Media, News &
## Communication Data, C206 -
## Sustainability Data, C211 -
## Transport & Logistics Data,
C221 - Web, IoT & Device Data,
## C231 - Other Data Categories ]
<industries>IndustryString values for each industry the data is
applicable to. Multiple values can be
specified.
[ All Industries, Energy and
Natural Ressources, Energy and
Natural Ressources:Building
Products, Energy and Natural
Ressources:Chemicals, Energy
and Natural Ressources:Mill
Products, Energy and Natural
Ressources:Mining, Energy and
Natural Ressources:Oil and Gas,
Energy and Natural
Ressources:Utilities, Financial
## Services, Financial
Services:Banking, Financial
Services:Insurance, Consumer
## Industries, Consumer
Industries:Agribusiness,
Consumer Industries:Consumer
## Products, Consumer
Industries:Fashion, Consumer
Industries:Life Sciences,
Consumer Industries:Retail,
Consumer Industries:Wholesale
## Distribution, Discrete
## Industries, Discrete
Industries:Aerospace and
## Defense, Discrete
Industries:Automotive, Discrete
Industries:High Tech, Discrete
Industries:Industrial Machinery
## 3/25/26, 8:00 AM
11This is custom documentation. For more information, please visit SAP Help Portal.

Technical ParameterMapped Name of Data Provider Profile
Parameter used in Data Sharing Cockpit
## Description
and Components, Service
## Industries, Service
Industries:Airlines, Service
Industries:Engineering,
Construction, and Operations,
Service Industries:Media,
Service Industries:Professional
## Services, Service
Industries:Railways, Service
Industries:Sports &
## Entertainment, Service
Industries:Telecommunications,
Service Industries:Travel and
## Transportation, Public
## Services, Public
Services:Defense and Security,
Public Services:Future Cities,
Public Services:Healthcare,
Public Services:Higher
Education and Research, Public
Services:Public Sector ]
<sapApplications>SAP ApplicationString values for each SAP Application the
data is applicable to. Multiple values can be
specified.
[ HR & People Engagement, HR &
People Engagement:Employee in
HR and People Engagements, HR &
People Engagement:Employee
Experience Management, HR &
People Engagement:Core HR and
Payroll, HR & People
Engagement:Talent Management,
HR & People Engagement:HR
Analytics and Workforce
Planning, CRM and Customer
Experience, CRM and Customer
Experience:Customer Data, CRM
and Customer
Experience:Marketing, CRM and
Customer Experience:Commerce,
CRM and Customer
Experience:Sales, CRM and
Customer Experience:Service,
ERP & Finance, ERP &
Finance:SAP S/4HANA, ERP &
Finance:ERP for Small and
Midsize Enterprises, ERP &
Finance:Financial Planning and
Analysis, ERP &
Finance:Accounting and
Financial Close, ERP &
Finance:Treasury Management,
ERP & Finance:Accounts
## Receivable, Billing & Revenue
## 3/25/26, 8:00 AM
12This is custom documentation. For more information, please visit SAP Help Portal.

Technical ParameterMapped Name of Data Provider Profile
Parameter used in Data Sharing Cockpit
## Description
Management, ERP &
Finance:Cybersecurity,
## Governance, Risk & Compliance,
## Network & Spend Management,
## Network & Spend
Management:Supplier Managemetn,
## Network & Spend
Management:Strategic Sourcing,
## Network & Spend
Management:Procurement, Network
& Spend Management:Services
Procurement and Contingent
## Workforce, Network & Spend
Management:Selling and
## Fulfillment, Network & Spend
Management:Travel and Expense,
## Business Technology Plattform,
## Business Technology
Plattform:Database and Data
## Management, Business Technology
Plattform:Application
Development and Integration,
## Business Technology
Plattform:Analytics, Business
## Technology
Plattform:Intelligent
## Technologies, Digital Supply
## Chain, Digital Supply
Chain:Supply Chain Planning,
Digital Supply Chain:Supply
## Chain Logistics, Digital Supply
Chain:Manufacturing, Digital
Supply Chain:R&D / Engineering,
Digital Supply Chain:Asset
## Management, Experience
## Management, Experience
Management:Brand Experience,
Experience Management:Customer
## Experience, Experience
Management:Product Experience,
Experience Management:Employee
## Experience ]
<contactEmail>EmailEmail address all consumer contacts are
sent to if the consumer uses the Contact
Provider button in the Data Provider page.
<sapEmail>SAP EmailAn email address for the internal
communication between the data provider
and SAP to get credentials from your Data
Marketplace system. This email is for
internal usage, consumers won't see it.
<country_code>CountryThe country where the data provider is
located.
## 3/25/26, 8:00 AM
13This is custom documentation. For more information, please visit SAP Help Portal.

Technical ParameterMapped Name of Data Provider Profile
Parameter used in Data Sharing Cockpit
## Description
<zipCode>ZIP CodeThe data provider's ZIP code.
<city>CityThe city as part of the address.
<address1>First AddressThe business address of the data provider.
<address2>Second AddressA second business address if needed.
<phoneNumber>Phone NumberA business telephone number, where
customers can reach the data provider.
<shipments>Data ShipmentThe shipment types which the data provider
supports:
<Direct>
<External>
<OpenSql>
<marketplaceVisibilities>Marketplace VisibilityThe visibility of the data provider's profile in
## Data Marketplace:
<public>: The profile and data
products will be visible for everyone
in the Public Data Marketplace
context owned by SAP.
<private>: The data provider can
create and participate in contexts of
type Private Data Products, Private
Data Exchange, or Data Shop. The
profile is only visible to users that
are members of the data provider's
contexts.
<internal>: Internal visibility of the
data provider profile is a
prerequisite to join or create
internal Contexts. An internal
context is intended for data
products that should only be visible
within a company.
For example, the following file will create a new data provider definition:
##  Sample Code
## {
"name": "Example Provider",
"contentAggregatorProviderID": "string",
"logo": "image object",
"description": "Lorem Ipsum description of my Provider",
"homepageUrl": "www.mydataprovidercompany.com",
"linkedinUrl": "www.linkedin.com/mydataprovidercompany",
"regionalCoverages": [
## 3/25/26, 8:00 AM
14This is custom documentation. For more information, please visit SAP Help Portal.

Use the .json file format to store the data product definition. It is needed for the upload which is part of the create command
for example.
You can find more information on data provider profiles in the Data Provider's Guide under Maintaining your Data Provider Profile.
Manage Data Marketplace Data Products via the Command Line
You can use the SAP Datasphere command line interface, datasphere, to manage and orchestrate Data Marketplace data
products, including batch creation, updates of properties such as pricing, status, or context assignments, and deletion. You can
also list all data products that belong to a certain data provider.
This topic contains the following sections:
## Prerequisites
datasphere marketplace products list
"Germany",
"France"
## ],
"dataCategories": [
## "C001",
## "C031"
## ],
## "industries": [
"Financial Services",
"Energy and Natural Ressources"
## ],
"sapApplications": [
"HR & People Engagement",
"ERP & Finance"
## ],
"contactEmail": "max.user@companymail.com",
"sapEmail": "max.user@sap.com",
"country_code": "DE",
"zipCode": "12345",
"city": "Walldorf",
"address1": "Dietmar-Hopp Allee 16",
"address2": "Address 2",
"phoneNumber": "+40(0) 151 123456",
## "shipments": [
"OpenSql"
## ],
"marketplaceVisibilities": [
## "public"
## ]
## }
##  Note
You must remove the empty properties from the .json file because empty properties cause an error (422 Unprocessable
## Entities).
## 3/25/26, 8:00 AM
15This is custom documentation. For more information, please visit SAP Help Portal.

datasphere marketplace products read
datasphere marketplace products create
datasphere marketplace products overwrite
datasphere marketplace products update
datasphere marketplace products install
datasphere marketplace products change-lifecycle-status
datasphere marketplace products delete
datasphere marketplace products-by-provider list
datasphere marketplace products-by-provider read
datasphere marketplace products-by-provider create
datasphere marketplace products-by-provider delete
datasphere marketplace products-by-provider overwrite
datasphere marketplace products-by-provider update
datasphere marketplace products-by-provider change-lifecycle-status
## Prerequisites
To manage data products on the command line, you must have a scoped role that grants you access to a space with the following
privileges:
Data Warehouse General (-R------) - To access SAP Datasphere.
Data Warehouse Data Builder (CRUD----) - To create, edit and delete data products.
The DW Modeler scoped role template, for example, grants these privileges.For more information, see Privileges and Permissions
and Standard Roles Delivered with SAP Datasphere.
You must, in addition:
Install the datasphere command line interface (see Install or Update the SAP Datasphere Command Line Interface).
Log in to your SAP Datasphere tenant (see Log into the Command Line Interface via an OAuth Client).
To browse the available commands, enter the following and press Return:
In environments where you are managing data products for multiple providers, you can use the following command:
datasphere marketplace products
datasphere marketplace products-by-provider
##  Note
New releases of data products cannot be created via the command line. You must use the Data Sharing Cockpit (see The Data
## Sharing Cockpit).
## 3/25/26, 8:00 AM
16This is custom documentation. For more information, please visit SAP Help Portal.

datasphere marketplace products list
Returns a simple list of all existing data products assigned to your user.
Listed are all data products of all data providers and content aggregators you are a member of.
ParameterDescription
--accept <accept>Format to return the content in.
## Choices:
application/vnd.sap.marketplace.providers.list+json
## (default)
application/vnd.sap.marketplace.providers.details+json
datasphere marketplace products read
Lists the properties of a single data product. You need to specify the data products UUID.
Use the list command to get all available UUIDs.
ParameterDescription
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
datasphere marketplace products create
Creates a new data product based on a configuration following the data product definition file format and stored as a .json file.
See The Data Product Definition File Format for more information.
Specify the full path to the input .json file, for example C:\temp\mydataproductdefinition.json.
The new data product is created in status Draft. You can change the status with the command change-lifecycle-status.
ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing your data
product definition.
## Alternative: --file-path Filename.json
--input <input>Specifies input as string to use for the command (optional).
datasphere marketplace products list
datasphere marketplace products read
datasphere marketplace products create
## 3/25/26, 8:00 AM
17This is custom documentation. For more information, please visit SAP Help Portal.

datasphere marketplace products overwrite
Overwrites all properties of the specified data product with the provided data in the data product definition file.
ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing your data
product definition.
## Alternative: --file-path Filename.json
--input <input>Specifies input as string to use for the command (optional).
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
Specify the full path to the input .json file, for example C:\temp\mydataproductdefinition.json.
datasphere marketplace products update
Updates only selected properties of the specified data product which are defined in the provided data product definition file.
You need to specify the data products UUID.
ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing your data
product definition.
## Alternative: --file-path Filename.json
--input <input>Specifies input as string to use for the command (optional).
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
Specify the full path to the input .json file, for example C:\temp\mydataproductdefinition.json.
datasphere marketplace products install
Installs a data product for a consumer after checking that:
The consumer has a valid license (if the data product is not a free data product).
datasphere marketplace products overwrite
##  Note
If you want to update specific properties only, use the update command.
datasphere marketplace products update
## 3/25/26, 8:00 AM
18This is custom documentation. For more information, please visit SAP Help Portal.

The product status is listed.
The shipment type is either "Direct" or "Integrated Delivery".
The consumer must belong to the context assigned to the data product. If a user doesn't have the required context
membership to trigger the installation, a 404 error is returned.
ParameterDescription
--space-id <space-id>Space identifier: this is the technical name of the space.
Example: "MY_SPACE_1"
--license-key <license-key>License key UUID. Optional: this parameter is required if the data
product is a licensed product.
--update-type <update-type>Optional parameter to define whether you want the data product to
be updated automatically and immediately ("Immediate"), or
manually ("Manual", default value).
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
datasphere marketplace products change-lifecycle-status
With this command you can change the lifecycle status of a data product. A newly created data product is automatically set to
status Draft.
Select one of the following status from the list:
## Listed
## Delisted
## Deactivated
Than specify the data products UUID.
ParameterDescription
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
--lifecycle-status <lifecycle-status>New lifecycle status.
datasphere marketplace products delete
Deletes an existing data product.
datasphere marketplace products install
datasphere marketplace products change-lifecycle-status
## 3/25/26, 8:00 AM
19This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
Confirm the intention to delete the data product.
datasphere marketplace products-by-provider list
Returns a list of data products of a certain data provider.
ParameterDescription
--accept <accept>Format to return the content in.
## Choices:
application/vnd.sap.marketplace.providers.list+json
## (default)
application/vnd.sap.marketplace.providers.details+json
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace products-by-provider read
Lists the properties of a single data product. You need to specify the technical ID and data provider UUID or content aggregator
## UUID.
ParameterDescription
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
datasphere marketplace products delete
datasphere marketplace products-by-provider list
datasphere marketplace products-by-provider read
## 3/25/26, 8:00 AM
20This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace products-by-provider create
Creates a new data product for a specified data provider based on a configuration following the data product definition file format
and stored as a .json file. See The Data Product Definition File Format for more information.
Specify the full path to the input .json file, for example C:\temp\mydataproductdefinition.json.
The new data product is created in status Draft. You can change the status with the command change-lifecycle-status.
ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing your data
product definition.
## Alternative: --file-path Filename.json
--input <input>Specifies input as string to use for the command (optional).
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace products-by-provider delete
Deletes an existing data product of a specified data provider.
datasphere marketplace products-by-provider create
## 3/25/26, 8:00 AM
21This is custom documentation. For more information, please visit SAP Help Portal.

Confirm the intention to delete the data product.
ParameterDescription
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace products-by-provider overwrite
Overwrites all properties of the specified data product with the provided data in the data product definition file.
ParameterDescription
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace products-by-provider delete
datasphere marketplace products-by-provider overwrite
##  Note
If you want to update specific properties only, use the update command.
## 3/25/26, 8:00 AM
22This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing your data
product definition.
## Alternative: --file-path Filename.json
--input <input>Specifies input as string to use for the command (optional).
datasphere marketplace products-by-provider update
Updates only selected properties of the specified data product which are defined in the provided data product definition file.
ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing your data
product definition.
## Alternative: --file-path Filename.json
--input <input>Specifies input as string to use for the command (optional).
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace products-by-provider change-lifecycle-status
With this command you can change the lifecycle status of a data product. A newly created data product is automatically set to
status Draft.
Select one of the following status from the list:
## Listed
## Delisted
## Deactivated
datasphere marketplace products-by-provider update
datasphere marketplace products-by-provider change-lifecycle-status
## 3/25/26, 8:00 AM
23This is custom documentation. For more information, please visit SAP Help Portal.

Then specify the data products UUID.
ParameterDescription
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
--lifecycle-status <lifecycle-status>New lifecycle status.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
## The Data Product Definition File Format
Properties of a data product are set and retrieved in the space definition file format and stored as a .json file.
A data product definition file must not exceed 25MB, and can contain the following information:
## Data Product Properties
Users with the DW Modeler role can create data products and set any data product properties (see Manage Data Marketplace
Data Products via the Command Line) using the following syntax:
##  Sample Code
## {
"dataProviderProductID": "<string>",
"contentAggregatorProductID": "<string>",
## "name": "<string>",
## "description": "<string>",
## "space": "<string>",
"pricingModel": "OneTime|Monthly",
"pricingDescription": "<string>",
## "price": "<number>",
"pricePerMonth": "<number>",
"priceCurrencyCode": "<string>",
"licenseKeyUrl": "<URL>",
"regionalCoverages": [
## "<string>",
## "<string>", ...
## ],
"dataCategories": [
## 3/25/26, 8:00 AM
24This is custom documentation. For more information, please visit SAP Help Portal.

## "<string>",
## "<string>", ...
## ],
## "industries": [
## "<string>",
## "<string>", ...
## ],
"sapApplications": [
## "<string>",
## "<string>", ...
## ],
## "shipments": [
"OpenSql|External|Direct"
## ],
"productArtifacts": [
## {
## "name": "<string>",
"dataFilter": "<string>",
## "columns": [
## {
## "name": "<string>"
## }
## ]
## }
## ],
"dataDocumentation": [
## {
## "name": "<string>",
## "description": "<string>",
"blobData": "<string>",
"mimeType": "pptx|ppt|doc|htm|html|pdf|xls|xlsx"
## }
## ],
"additionalDataDocumentation": [
## {
## "name": "<string>",
## "description": "<string>",
"blobData": "<string>",
"mimeType": "pptx|ppt|doc|htm|html|pdf|xls|xlsx"
## }
## ],
"sampleBlobs": [
## {
## "name": "<string>",
## "description": "<string>",
"blobData": "<string>",
"mimeType": "json"
## }
## ],
## "images": [
## {
## "name": "<string>",
## "description": "<string>",
"blobData": "<string>",
## 3/25/26, 8:00 AM
25This is custom documentation. For more information, please visit SAP Help Portal.

ParameterMapped Name of Data Product Parameter
used in Data Sharing Cockpit
## Description
<dataProviderProductID>not set manually in Data Sharing CockpitThe unique ID of the given product in the
system of the data provider.
<contentAggregatorProductID>not set manually Data Sharing CockpitThe unique ID of the given product in the
system of the content aggregator (if the
corresponding data provider is managed by
a content aggregator).
<name>NameEnter a name for your data product.
<description>DescriptionEnter precise and meaningful information
about your data product: for example, what
kind of data it contains and what it's used
for.
<space>Artifact SpaceEnter the technical name of the space that
contains the referenced data artifacts of the
product. This is a mandatory property if
your shipment type is set to Direct. The
user who calls the API must have access to
the space (must be assigned to space).
<pricingModel>Pricing ModelSelect the pricing model for your data
product: One Time or Monthly. This
setting is only relevant for contract type
LicenseKey.
<pricingDescription>Pricing DescriptionExplain the pricing to your consumers.
Mandatory setting for <contractType>
LicenseKey, otherwise optional. Verbal
"mimeType": "bmp|svg|gif|jfif|jpe|jpeg|jpg|png|tif|tiff"
## }
## ],
"legalDocuments": [
## {
## "name": "<string>",
## "description": "<string>",
"blobData": "<string>",
"mimeType": "pptx|ppt|doc|htm|html|pdf|xls|xlsx"
## }
## ],
"termsOfUse": "string",
"sizeCategory": "S|M|L|XL|XXL|XXXL",
"contractType": "Free|LicenseKey|OnRequest",
"deliveryMode": "OneTime|Full",
"deliveryPattern": "Daily|Weekly|Biweekly|Monthly|Quarterly|Yearly|Other",
"deliveryPatternDescription": "<string>",
## "contexts": [
## "<string>",
## "<string>", ...
## ],
## }
## 3/25/26, 8:00 AM
26This is custom documentation. For more information, please visit SAP Help Portal.

ParameterMapped Name of Data Product Parameter
used in Data Sharing Cockpit
## Description
description of the pricing model and/or
metric and potentially also the price.
<price>PriceState the one-time price. Mandatory setting
for <pricingModel> OneTime, otherwise
optional. The associated currency also has
to be provided in (priceCurrencyCode).
<pricePerMonth>Price per MonthState the monthly price. Mandatory setting
for <pricingModel> Monthly, otherwise
optional. Gives the monthly product
subscription price. The associated currency
also has to be provided
(priceCurrencyCode).
<priceCurrencyCode>Currency CodeEnter the currency code to be used, for
example: EUR, USD. Mandatory setting for
<pricingModel> Monthly or OneTime,
otherwise optional. For valid currency codes
see the drop-down list in the Data Sharing
Cockpit under Create New Data Provider
## Profile.
<licenseKeyUrl>URL for License Key PurchaseEnter the URL to the shop of the data
provider where consumers can purchase
licenses for the data product.
<regionalCoverages>Regional CoverageString values for each region the data is
applicable to. Multiple values can be
specified.
## [ Global, Europe, North
## America, South America, Central
## America, Asia, Africa,
## Afghanistan, Aland Islands,
## Albania, Algeria, American
## Samoa, Andorra, Angola,
## Anguilla, Antarctica, Antigua
and Barbuda, Argentina,
## Armenia, Aruba, Australia,
## Austria, Azerbaijan, Bahamas,
## Bahrain, Bangladesh, Barbados,
## Belarus, Belgium, Belize,
## Benin, Bermuda, Bhutan,
## Bolivia, Bonaire, Sint
Eustatius and Saba, Bosnia and
## Herzegovina, Botswana, Bouvet
## Island, Brazil, British Indian
## Ocean Territory, Brunei
## Darussalam, Bulgaria, Burkina
## Faso, Burundi, Cambodia,
## Cameroon, Canada, Cape Verde,
## Cayman Islands, Central African
## Republic, Chad, Chile, China,
## Christmas Island, Cocos
(Keeling) Islands, Colombia,
## Comoros, Congo, Congo, The
## 3/25/26, 8:00 AM
27This is custom documentation. For more information, please visit SAP Help Portal.

ParameterMapped Name of Data Product Parameter
used in Data Sharing Cockpit
## Description
Democratic Republic of, Cook
## Islands, Costa Rica, Cote
d'Ivoire, Croatia, Cuba,
CuraÃ§ao, Cyprus, Czechia,
## Denmark, Djibouti, Dominica,
## Dominican Republic, Egypt, El
## Salvador, Equatorial Guinea,
## Eritrea, Estonia, Ethiopia,
Falkland Islands (Malvinas),
## Faroe Islands, Fiji, Finland,
## France, French Guiana, French
## Polynesia, French Southern
## Territories, Gabon, Gambia,
## Georgia, Germany, Ghana,
## Gibraltar, Greece, Greenland,
## Grenada, Guadeloupe, Guam,
## Guatemala, Guernsey, Guinea,
Guinea-Bissau, Guyana, Haiti,
Heard and Mc Donald Islands,
Holy See (Vatican City State),
## Honduras, Hong Kong, Hungary,
## Iceland, India, Indonesia,
Iran, Islamic Republic of,
Iraq, Ireland, Isle of Man,
## Israel, Italy, Jamaica, Japan,
## Jersey, Jordan, Kazakstan,
## Kenya, Kiribati, Korea,
## Democratic People's Republic
of, Korea, Republic of, Kosovo
(temporary code), Kuwait,
## Kyrgyzstan, Lao, People's
## Democratic Republic, Latvia,
## Lebanon, Lesotho, Liberia,
## Libyan Arab Jamahiriya,
## Liechtenstein, Lithuania,
## Luxembourg, Macao, Macedonia,
## Madagascar, Malawi, Malaysia,
## Maldives, Mali, Malta, Marshall
## Islands, Martinique,
## Mauritania, Mauritius, Mayotte,
## Mexico, Micronesia, Federated
States of, Moldova, Republic
of, Monaco, Mongolia,
## Montenegro, Montserrat,
## Morocco, Mozambique, Myanmar,
## Namibia, Nauru, Nepal,
## Netherlands, Netherlands
## Antilles, New Caledonia, New
## Zealand, Nicaragua, Niger,
## Nigeria, Niue, Norfolk Island,
## Northern Mariana Islands,
## Norway, Oman, Pakistan, Palau,
## Palestinian Territory,
## Occupied, Panama, Papua New
## Guinea, Paraguay, Peru,
## 3/25/26, 8:00 AM
28This is custom documentation. For more information, please visit SAP Help Portal.

ParameterMapped Name of Data Product Parameter
used in Data Sharing Cockpit
## Description
## Philippines, Pitcairn, Poland,
## Portugal, Puerto Rico, Qatar,
Republic of Serbia, Reunion,
## Romania, Russia Federation,
Rwanda, Saint BarthŽlemy, Saint
## Helena, Saint Kitts & Nevis,
## Saint Lucia, Saint Martin,
Saint Pierre and Miquelon,
Saint Vincent and the
## Grenadines, Samoa, San Marino,
Sao Tome and Principe, Saudi
Arabia, Senegal, Serbia and
## Montenegro, Seychelles, Sierra
## Leone, Singapore, Sint Maarten,
## Slovakia, Slovenia, Solomon
## Islands, Somalia, South Africa,
## South Georgia & The South
## Sandwich Islands, South Sudan,
## Spain, Sri Lanka, Sudan,
Suriname, Svalbard and Jan
## Mayen, Swaziland, Sweden,
## Switzerland, Syrian Arab
Republic, Taiwan, Province of
## China, Tajikistan, Tanzania,
United Republic of, Thailand,
Timor-Leste, Togo, Tokelau,
Tonga, Trinidad and Tobago,
## Tunisia, Turkey, Turkish Rep N
Cyprus, Turkmenistan, Turks and
## Caicos Islands, Tuvalu, Uganda,
## Ukraine, United Arab Emirates,
## United Kingdom, United States,
## United States Minor Outlying
## Islands, Uruguay, Uzbekistan,
## Vanuatu, Venezuela, Vietnam,
## Virgin Islands, British, Virgin
Islands, U.S., Wallis and
## Futuna, Western Sahara, Yemen,
## Zambia, Zimbabwe ]
<dataCategories>Data CategoryCoded values for each data category.
Multiple values can be specified.
## [ C001 - Benchmarking Data,
## C011 - Company Data, C021 -
## Countries, Regions & Cities
## Data, C031 - Culture & Sports
## Data, C041 - Environmental &
## Weather Data, C051 - Finance &
## Economy Data, C061 - Geospatial
## Data, C071 - Health Data, C081
## - Hospitality, Travel & Tourism
Data, C091 - Industry-Specific
## Data, C101 - Innovation & Trend
## Data, C111 - Legal & Justice
## Data, C121 - Market & Consumer
## 3/25/26, 8:00 AM
29This is custom documentation. For more information, please visit SAP Help Portal.

ParameterMapped Name of Data Product Parameter
used in Data Sharing Cockpit
## Description
## Data, C131 - Media &
## Entertainment Data, C141 -
## Mobility Data, C151 - Natural
## Resources & Energy Data, C161 -
## Political Data, C171 - Product
## & Services Data, C181 - Public
## Sector & Society Data, C191 -
## Science & Technology Data, C201
## - Social Media, News &
## Communication Data, C206 -
## Sustainability Data, C211 -
## Transport & Logistics Data,
C221 - Web, IoT & Device Data,
## C231 - Other Data Categories ]
<industries>IndustryString values for each industry the data is
applicable to. Multiple values can be
specified.
[ All Industries, Energy and
Natural Ressources, Energy and
Natural Ressources:Building
Products, Energy and Natural
Ressources:Chemicals, Energy
and Natural Ressources:Mill
Products, Energy and Natural
Ressources:Mining, Energy and
Natural Ressources:Oil and Gas,
Energy and Natural
Ressources:Utilities, Financial
## Services, Financial
Services:Banking, Financial
Services:Insurance, Consumer
## Industries, Consumer
Industries:Agribusiness,
Consumer Industries:Consumer
## Products, Consumer
Industries:Fashion, Consumer
Industries:Life Sciences,
Consumer Industries:Retail,
Consumer Industries:Wholesale
## Distribution, Discrete
## Industries, Discrete
Industries:Aerospace and
## Defense, Discrete
Industries:Automotive, Discrete
Industries:High Tech, Discrete
Industries:Industrial Machinery
and Components, Service
## Industries, Service
Industries:Airlines, Service
Industries:Engineering,
Construction, and Operations,
Service Industries:Media,
Service Industries:Professional
## Services, Service
## 3/25/26, 8:00 AM
30This is custom documentation. For more information, please visit SAP Help Portal.

ParameterMapped Name of Data Product Parameter
used in Data Sharing Cockpit
## Description
Industries:Railways, Service
Industries:Sports &
## Entertainment, Service
Industries:Telecommunications,
Service Industries:Travel and
## Transportation, Public
## Services, Public
Services:Defense and Security,
Public Services:Future Cities,
Public Services:Healthcare,
Public Services:Higher
Education and Research, Public
Services:Public Sector ]
<sapApplications>SAP ApplicationString values for each SAP Application the
data is applicable to. Multiple values can be
specified.
[ HR & People Engagement, HR &
People Engagement:Employee in
HR and People Engagements, HR &
People Engagement:Employee
Experience Management, HR &
People Engagement:Core HR and
Payroll, HR & People
Engagement:Talent Management,
HR & People Engagement:HR
Analytics and Workforce
Planning, CRM and Customer
Experience, CRM and Customer
Experience:Customer Data, CRM
and Customer
Experience:Marketing, CRM and
Customer Experience:Commerce,
CRM and Customer
Experience:Sales, CRM and
Customer Experience:Service,
ERP & Finance, ERP &
Finance:SAP S/4HANA, ERP &
Finance:ERP for Small and
Midsize Enterprises, ERP &
Finance:Financial Planning and
Analysis, ERP &
Finance:Accounting and
Financial Close, ERP &
Finance:Treasury Management,
ERP & Finance:Accounts
## Receivable, Billing & Revenue
Management, ERP &
Finance:Cybersecurity,
## Governance, Risk & Compliance,
## Network & Spend Management,
## Network & Spend
Management:Supplier Managemetn,
## Network & Spend
Management:Strategic Sourcing,
## 3/25/26, 8:00 AM
31This is custom documentation. For more information, please visit SAP Help Portal.

ParameterMapped Name of Data Product Parameter
used in Data Sharing Cockpit
## Description
## Network & Spend
Management:Procurement, Network
& Spend Management:Services
Procurement and Contingent
## Workforce, Network & Spend
Management:Selling and
## Fulfillment, Network & Spend
Management:Travel and Expense,
## Business Technology Plattform,
## Business Technology
Plattform:Database and Data
## Management, Business Technology
Plattform:Application
Development and Integration,
## Business Technology
Plattform:Analytics, Business
## Technology
Plattform:Intelligent
## Technologies, Digital Supply
## Chain, Digital Supply
Chain:Supply Chain Planning,
Digital Supply Chain:Supply
## Chain Logistics, Digital Supply
Chain:Manufacturing, Digital
Supply Chain:R&D / Engineering,
Digital Supply Chain:Asset
## Management, Experience
## Management, Experience
Management:Brand Experience,
Experience Management:Customer
## Experience, Experience
Management:Product Experience,
Experience Management:Employee
## Experience ]
<shipments>Data ShipmentSpecify the shipment types you are
offering. These shipment types are used if a
customer filters offerings for a distinct
shipment type. It is particularly important if
the data provider has no products listed yet
as only the shipment types given here are
used for the search.
Select one of the following shipment types:
## Direct
The data is copied directly into the
space that the consumers select.
## External
The data is delivered by sharing
files outside SAP Datasphere.
OpenSql
## 3/25/26, 8:00 AM
32This is custom documentation. For more information, please visit SAP Help Portal.

ParameterMapped Name of Data Product Parameter
used in Data Sharing Cockpit
## Description
The consumers need to provide an
Open SQL Schema to you, using the
Data Inbox. Once activated, the data
is accessible through the Data
Builder and the provided schema
appears as a source.
<productArtifacts>ViewsSpecify one or multiple views from the
given <space> that should be contained in
the data product. Selecting tables is not
supported.
If <shipments> is set to Direct in
combination with the lifecycle status
Listed, this is a mandatory property. For
all other shipment types the product
artifacts have to be left out.
You can also specify filters to be applied to
the view.
<dataDocumentation>Data DocumentationSpecify a file containing data
documentation.
## String Array
<additionalDataDocumentation>Additional Data DocumentationA Base64 encoded file containing additional
data documentation.
Supported MIME types: pptx, ppt, doc, htm,
html, pdf, xls, xlsx.
<sampleBlobs>Sample DataA .json file containing sample data.
<images>ImageAn image representing the data product. It
has to be Base64 encoded and of the
following MIME types: bmp, svg, gif, jfif, jpe,
jpeg, jpg, png, tif, tiff
<legalDocuments>Legal DescriptionA Base64 encoded file containing legal
information. Supported MIME types: pptx,
ppt, doc, htm, html, pdf, xls, xlsx.
<termsOfUse>Terms & ConditionsWritten, unformatted description of the
product’s terms of use. Terms of use are
shown and confirmed by the customer
during product activation
<sizeCategory>Size CategoryThis parameter is an information on how
many records can be approximately
expected in the data set. It should give a
rough size estimation also in terms of
consumed data volume in the target space.
S = Less than 1,000 records
M = Between 1,000 and 100,000 records
L = Between 100,000 and 1,000,000
## 3/25/26, 8:00 AM
33This is custom documentation. For more information, please visit SAP Help Portal.

ParameterMapped Name of Data Product Parameter
used in Data Sharing Cockpit
## Description
XL = between 1,000,000 and 10,000,000
records
XXL = between 10,000,000 records and
100,000,000 records
XXXL = more than 100,000,000 records
<contractType>Contract TypeDefines how access to the product is
managed/granted.
OnRequest is the mandatory contract
type for all products that have shipment
type OpenSql” or ExternalDelivery.
Free“: Customer can activate the product
without any further authorization by the
## Data Provider.
LicenseKey: The customer will need a
valid license to key to authorize the product
activation. The Data Provider can create a
license through the Data Sharing Cockpit
and give a customer access through
activation keys which he can generate for
this license. It's also advised to specify the
URL to the external shop (<licenseKeyUrl>)
to purchase license keys, if available.
<deliveryMode>Delivery ModeControls if processes are activated that
allow pushing regular data updates to
customers of the given product:
OneTime: The data set is static and
the customer should not expect
updates on the data. Still the
customer can trigger a refresh of
the data if this should be necessary
for any reason.
Full: The data set is periodically
refreshed. The refresh pattern is
described by the <DeliveryPattern>
and <DeliveryPatternDescription>.
The <DeliveryMode> is only
relevant if <ShipmentType> is set to
## Direct.
##  Note
If you create a data product in full
delivery using the CLI, you cannot create
a release with the CLI. Make sure to
manually create a release in the
Publishing Management section of the
Data Sharing Cockpit. Indeed, a release
is mandatory if you want to list your data
product for instance.
## 3/25/26, 8:00 AM
34This is custom documentation. For more information, please visit SAP Help Portal.

ParameterMapped Name of Data Product Parameter
used in Data Sharing Cockpit
## Description
<deliveryPattern>Delivery PatternProvides information on the update pattern
of the data. Additionally, more precise
information (e.g. on the time of the update
or on the weekday etc.) can be given in the
<DeliveryPatternDescription>. This
parameter is mandatory for
<DeliveryMode> = Full.
Possible values: <Daily>, <Weekly>,
<Biweekly>, <Monthly><Quarterly>,
<Yearly>, <Other>
<deliveryPatternDescription>Delivery Pattern DescriptionFree text that provides additional
information when exactly a customer can
expect an update of the product data.
Example: "Data is delivered on the 2nd
workday of a week at 7pm CET"
<contexts>ContextNames of contexts in which the given data
product is visible.
For example, the following code snippet defines a new data product:
##  Sample Code
## {
"dataProviderProductID": "My_Data_Product",
"contentAggregatorProductID": "CW_4711",
"name": "Sales Sample Data for SAP",
"description": "Lorem Ipsum description of my Provider",
"space": "SAMPLE_SPACE",
"pricingModel": "OneTime",
"pricingDescription": "string",
## "price": 599.99,
"pricePerMonth": 9.99,
"priceCurrencyCode": "string",
"licenseKeyUrl": "http://mysapdatalicenseshop.com",
"regionalCoverages": [
"Germany",
"France"
## ],
"dataCategories": [
## "C001",
## "C031"
## ],
## "industries": [
"Financial Services",
"Energy and Natural Ressources"
## ],
"sapApplications": [
"HR & People Engagement",
"ERP & Finance"
## 3/25/26, 8:00 AM
35This is custom documentation. For more information, please visit SAP Help Portal.

## ],
## "shipments": [
"OpenSql"
## ],
"productArtifacts": [
## {
"name": "My_View",
"dataFilter": "country = 'france' and year = '2019'",
## "columns": [
## {
## "name": "string"
## }
## ]
## }
## ],
"dataDocumentation": [
## {
"name": "My_DataDocumentation_File.pdf",
"description": "My data documentation file",
"blobData": "string",
"mimeType": "doc"
## }
## ],
"additionalDataDocumentation": [
## {
"name": "My_Documentation_File.pdf",
"description": "My additional data documentation file",
"blobData": "string",
"mimeType": "doc"
## }
## ],
"sampleBlobs": [
## {
"name": "My_File.json",
"description": "My sample data",
"blobData": "string",
"mimeType": "json"
## }
## ],
## "images": [
## {
"name": "My_Image_File.jpg",
"description": "My image file",
"blobData": "string",
"mimeType": "jpg"
## }
## ],
"legalDocuments": [
## {
"name": "My_Legal_File.pdf",
"description": "My legal document",
"blobData": "string",
"mimeType": "doc"
## }
## 3/25/26, 8:00 AM
36This is custom documentation. For more information, please visit SAP Help Portal.

Use the .json file format to store the data product definition. It is needed for the upload which is part of the create command
for example.
You can find more information on creating data products in the Data Provider's Guide under Creating Marketplace Data Products.
Manage Data Marketplace Licenses via the Command Line
You can use the SAP Datasphere command line interface, datasphere, to create and manage Data Marketplace licenses in the
data sharing cockpit.
This topic contains the following sections:
## Prerequisites
datasphere marketplace licenses-by-provider list
datasphere marketplace licenses-by-provider create
datasphere marketplace licenses-by-provider read
datasphere marketplace licenses-by-provider update
datasphere marketplace licenses-by-provider overwrite
datasphere marketplace licenses-by-provider delete
datasphere marketplace licenses-by-provider change-lifecycle-status
datasphere marketplace licenses-by-provider keys list
datasphere marketplace licenses-by-provider keys generate
datasphere marketplace licenses-by-provider keys delete
datasphere marketplace licenses-by-provider products add
datasphere marketplace licenses-by-provider products delete
datasphere marketplace licenses-by-provider keys assign-users
## Prerequisites
To manage licenses on the command line, you must have a scoped role that grants you access to a space with the following
privileges:
## ],
"termsOfUse": "The terms of use are complex.",
"sizeCategory": "S",
"contractType": "Free",
"deliveryMode": "OneTime",
"deliveryPattern": "Weekly",
"deliveryPatternDescription": "Data is delivered on the 2nd workday of a week at 7pm CET",
## "contexts": [
"My Private Context"
## ]
## }
## 3/25/26, 8:00 AM
37This is custom documentation. For more information, please visit SAP Help Portal.

Data Warehouse General (-R------) - To access SAP Datasphere.
Data Warehouse Data Builder (CRUD----) - To create, edit and delete licenses.
The DW Modeler scoped role template, for example, grants these privileges.For more information, see Privileges and Permissions
and Standard Roles Delivered with SAP Datasphere.
You must, in addition:
Install the datasphere command line interface (see Install or Update the SAP Datasphere Command Line Interface).
Log in to your SAP Datasphere tenant (see Log into the Command Line Interface via an OAuth Client).
For more information about managing your licenses and generating activation keys for consumers to ensure compliant access to
your data products, see Managing Licenses.
datasphere marketplace licenses-by-provider list
Returns a simplified list of all the licenses available for your data provider profile.
ParameterDescription
--accept <accept>Format to return the content in.
## Choices:
application/vnd.sap.marketplace.licenses.list+json
## (default)
application/vnd.sap.marketplace.licenses.details+json
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace licenses-by-provider create
Creates a new license.
The new license is created in status Draft. You can change the status with the command change-lifecycle-status.
datasphere marketplace licenses-by-provider list
datasphere marketplace licenses-by-provider create
## 3/25/26, 8:00 AM
38This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing your
license definition.
--input <input>Specifies input as string to use for the command (optional).
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace licenses-by-provider read
Lists the properties of a license. You must specify the license UUID.
ParameterDescription
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--license-identifier <license-identifier>License UUID.
datasphere marketplace licenses-by-provider update
Updates properties of a specified license.
You must specify the license UUID.
datasphere marketplace licenses-by-provider read
datasphere marketplace licenses-by-provider update
## 3/25/26, 8:00 AM
39This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing your
license definition.
--input <input>Specifies input as string to use for the command (optional).
--license-identifier <license-identifier>License UUID.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace licenses-by-provider overwrite
Overwrites all the properties of a specified license.
ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing your
license definition.
--input <input>Specifies input as string to use for the command (optional).
--license-identifier <license-identifier>License UUID.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace licenses-by-provider overwrite
##  Note
If you want to update specific properties only, use the update command.
## 3/25/26, 8:00 AM
40This is custom documentation. For more information, please visit SAP Help Portal.

datasphere marketplace licenses-by-provider delete
Deletes an existing license.
ParameterDescription
--license-identifier <license-identifier>License UUID.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace licenses-by-provider change-lifecycle-status
Changes the lifecycle status of a license from Draft to Active, or vice versa. A newly created license is automatically set to status
## Draft.
Select the Active (or Draft) status, then specify the license UUID.
ParameterDescription
--license-identifier <license-identifier>License UUID.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace licenses-by-provider keys list
datasphere marketplace licenses-by-provider delete
datasphere marketplace licenses-by-provider change-lifecycle-status
## 3/25/26, 8:00 AM
41This is custom documentation. For more information, please visit SAP Help Portal.

Returns a list of all the existing activation keys for a specified license.
ParameterDescription
--license-identifier <license-identifier>License UUID.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace licenses-by-provider keys generate
Generates activation keys for a specified license.
ParameterDescription
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--license-identifier <license-identifier>License UUID.
--file-path <path>Enter a path to a file with a .json extension containing the keys.
--input <input>Specifies input as string to use for the command (optional).
datasphere marketplace licenses-by-provider keys delete
Deletes an activation key from a specified license.
datasphere marketplace licenses-by-provider keys list
datasphere marketplace licenses-by-provider keys generate
## 3/25/26, 8:00 AM
42This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--license-identifier <license-identifier>License UUID.
--file-path <path>Enter a path to a file with a .json extension containing the keys.
--input <input>Specifies input as string to use for the command (optional).
datasphere marketplace licenses-by-provider products add
Add data products to a license.
ParameterDescription
--license-identifier <license-identifier>License UUID.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--file-path <path>Enter a path to a file with a .json extension containing your
license definition.
--input <input>Specifies input as string to use for the command (optional).
datasphere marketplace licenses-by-provider products delete
Remove data products from a license.
datasphere marketplace licenses-by-provider keys delete
## 3/25/26, 8:00 AM
43This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--license-identifier <license-identifier>License UUID.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--file-path <path>Enter a path to a file with a .json extension containing your
license definition.
--input <input>Specifies input as string to use for the command (optional).
datasphere marketplace licenses-by-provider keys assign-users
Assigns users to a license key.
When a consumer installs the product for the first time, the marketplace service verifies the user account's eligibility based on the
registered email address. It then generates a key and activates the data product in the background. This allows the consumer to
immediately install a data product that requires a license key, without needing to enter the license key.
ParameterDescription
## --license-identifier
## <license-identifier>
License UUID.
## --provider-identifier
## <provider-identifier>
Provider identifier.
You can either:
Provide the UUID of the data provider or of the content aggregator.
Provide the UUID of a content aggregator and a contentAggregatorProviderID
separated by a colon.
Example: List [ "0b0dfe8e-f974-407d-8987-6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-monitoring-solutions-all-cou-rubix-data-
sciences" ]”
--filePath <user-file>Enter a path to a file with a .json extension containing the required information for the users you want
to assign (email address, keyUUID, tenant URL).
Sample payload:
datasphere marketplace licenses-by-provider keys assign-users
## [
## {
## 3/25/26, 8:00 AM
44This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--input <input>Specifies input as string to use for the command (optional).
## The License Definition File Format
The properties of a license definition are set and retrieved in the space definition file format and stored as a .json file.
A license definition file must not exceed 25MB, and can contain the following information:
## License Properties
Users with the DW Modeler role can create licenses and set any license properties (see Manage Data Marketplace Licenses via the
Command Line) using the following syntax:
Parameters are set as follow:
Technical ParameterMapped Name of License Parameter used
in Data Sharing Cockpit
## Description
<providerUUID>Data ProviderEnter the unique identifier (UUID) of the
data provider (string in UUID format).
<reference>ReferenceEnter a descriptive name, a contract
number, or any other reference information
## (string).
## "email" :"john.doe@sap.com",
"keyUUID":"1b9e9f0b-266e-4422-9354-5647c45c5dd5",
"tenantURL": "dwc-master-hc-datama-cons.master.hanacloudservices.cloud.sap"
## },
## {
## "email" :"jane.smith@sap.com",
"keyUUID":"e5faa991-6a16-44a5-8380-a1f168d2b93d",
"tenantURL": "dwc-master-hc-datama-cons2.master.hanacloudservices.cloud.sap"
## }
## ]

##  Sample Code
## {
"providerUUID": "<string>",
## "reference": "<string>",
## "company": "<string>",
## "domains": ["<string>", "<string>", ...],
"validUntil": "<string>",
## "scope": ["<string>", "<string>", ...]
## }
## 3/25/26, 8:00 AM
45This is custom documentation. For more information, please visit SAP Help Portal.

Technical ParameterMapped Name of License Parameter used
in Data Sharing Cockpit
## Description
<company>CompanyEnter the name of the company that is
going to use the license (string).
<domains>DomainsEnter one or more domains to restrict the
validity of the license (array of strings, each
string representing a domain).
<validUntil>Valid UntilEnter the last day of the validity of the
license (string in date-time format).
<scope>License ScopeSelect the data products that you want to
include in the license scope (array of
strings, each string representing a product
UUID to be included in the license scope).
For example, the following code snippet defines a new license:
Use the .json file format to store the license definition. It is needed for the upload which is part of the create command for
example.
You can find more information on licenses in the Data Provider's Guide under Managing Licenses.
Manage Data Marketplace Releases via the Command Line
You can use the SAP Datasphere command line interface, datasphere, to publish and manage Data Marketplace data product
releases.
This topic contains the following sections:
## Prerequisites
datasphere marketplace releases list
datasphere marketplace releases create
datasphere marketplace releases read
datasphere marketplace releases update
##  Sample Code
## {
"providerUUID": "66c9b1e6-1d84-4f1d-8f98-1c1e26f54b8d",
"reference": “Example Reference",
"company": "Example Company",
## "domains": ["example.com", "anotherexample.com"],
"validUntil": "2023-02-16T16:20:20.698Z",
"scope": ["dcccaddb-e343-4830-b0e3-8a0233309c24", "77d0a15d-a68b-4e6d-b7ea-262b16b03cce"]
## }
## 3/25/26, 8:00 AM
46This is custom documentation. For more information, please visit SAP Help Portal.

datasphere marketplace releases overwrite
datasphere marketplace releases delete
datasphere marketplace releases publish
datasphere marketplace releases lock
datasphere marketplace releases unlock
datasphere marketplace releases lock-all
datasphere marketplace releases unlock-all
## Prerequisites
To manage releases on the command line, you must have a scoped role that grants you access to a space with the following
privileges:
Data Warehouse General (-R------) - To access SAP Datasphere.
Data Warehouse Data Builder (CRUD----) - To create, edit and delete releases.
The DW Modeler scoped role template, for example, grants these privileges.For more information, see Privileges and Permissions
and Standard Roles Delivered with SAP Datasphere.
You must, in addition:
Install the datasphere command line interface (see Install or Update the SAP Datasphere Command Line Interface).
Log in to your SAP Datasphere tenant (see Log into the Command Line Interface via an OAuth Client).
The publishing management within Data Marketplace allows controlled data updates and shipment of these updates to your
consumers. For each data product update, you create a new release. For more information about Data Marketplace releases, see
## Publishing New Releases.
datasphere marketplace releases list
Returns a simplified list of all the releases of a data product.
ParameterDescription
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
--accept <accept>Format to return the content in.
## Choices:
application/vnd.sap.marketplace.releases.list+json
## (default)
application/vnd.sap.marketplace.releases.details+json
datasphere marketplace releases list
## 3/25/26, 8:00 AM
47This is custom documentation. For more information, please visit SAP Help Portal.

datasphere marketplace releases create
Creates a new release.
ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing your
release definition.
--input <input>Specifies input as string to use for the command (optional).
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
datasphere marketplace releases read
Lists the properties of a release. You must specify the release UUID.
ParameterDescription
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
--release-identifier <release-identifier>Release UUID.
datasphere marketplace releases update
Updates properties of a specified release for a data product.
You must specify the data product UUID and the release UUID.
ParameterDescription
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
--file-path <path>Enter a path to a file with a .json extension containing your
release definition.
--input <input>Specifies input as string to use for the command (optional).
--release-identifier <release-identifier>Release UUID.
datasphere marketplace releases create
datasphere marketplace releases read
datasphere marketplace releases update
## 3/25/26, 8:00 AM
48This is custom documentation. For more information, please visit SAP Help Portal.

datasphere marketplace releases overwrite
Overwrites all the properties of a specified release.
ParameterDescription
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
--file-path <path>Enter a path to a file with a .json extension containing your
release definition.
--input <input>Specifies input as string to use for the command (optional).
--release-identifier <release-identifier>Release UUID.
datasphere marketplace releases delete
Deletes an existing release.
ParameterDescription
--release-identifier <release-identifier>Release UUID.
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
datasphere marketplace releases publish
Publishes a release to make data product updates available to the consumers.
ParameterDescription
--release-identifier <release-identifier>Release UUID.
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
datasphere marketplace releases overwrite
##  Note
If you want to update specific properties only, use the update command.
datasphere marketplace releases delete
datasphere marketplace releases publish
## 3/25/26, 8:00 AM
49This is custom documentation. For more information, please visit SAP Help Portal.

datasphere marketplace releases lock
Locks a certain release of a data product.
ParameterDescription
--release-identifier <release-identifier>Release UUID.
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
datasphere marketplace releases unlock
Unlocks a certain release of a data product.
ParameterDescription
--release-identifier <release-identifier>Release UUID.
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
datasphere marketplace releases lock-all
Locks all the releases of a data product.
ParameterDescription
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
and get their UUIDs.
datasphere marketplace releases unlock-all
Unlocks all the releases of a data product.
ParameterDescription
--data-product-uuid <data-product-uuid>Data product UUID. You can use the datasphere marketplace
products list command to find the available data products
datasphere marketplace releases lock
datasphere marketplace releases unlock
datasphere marketplace releases lock-all
datasphere marketplace releases unlock-all
## 3/25/26, 8:00 AM
50This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
and get their UUIDs.
## The Release Definition File Format
The properties of a release definition are set and retrieved in the space definition file format and stored as a .json file.
A release definition file must not exceed 25MB, and can contain the following information:
## Release Properties
Users with the DW Modeler role can create releases and set any release properties (see Manage Data Marketplace Releases via the
Command Line) using the following syntax:
Parameters are set as follow:
Technical ParameterMapped Name of Release Parameter used
in Data Sharing Cockpit
## Description
<dataContained>Data ContainedEnter a description of the data contained in
the release (string).
<comment>CommentEnter a comment for the release (string).
<from>Date RangeEnter the start date of the release (string in
date-time format).
<to>Date RangeEnter the end date of the release (string in
date-time format).
<isLocked>LockedIndicate if the release is locked or not
## (boolean).
<isPublished> Indicate if the release is published or not
## (boolean).
For example, the following code snippet defines a new release:
##  Sample Code
## {
"dataContained": "<string>",
## "comment": "<string>",
## "from": "<string>",
## "to": "<string>",
"isLocked": "<boolean>",
"isPublished": "<boolean>"
## }
##  Sample Code
## {
"dataContained": "Data Contained Description",
"comment": "Release Comment",
## 3/25/26, 8:00 AM
51This is custom documentation. For more information, please visit SAP Help Portal.

Use the .json file format to store the release definition. It is needed for the upload which is part of the create command for
example.
You can find more information on releases in the Data Provider's Guide under Publishing New Releases.
Manage Data Marketplace Contexts via the Command Line
You can use the SAP Datasphere command line interface, datasphere, to create and manage Data Marketplace contexts.
This topic contains the following sections:
## Prerequisites
datasphere marketplace contexts-by-provider list
datasphere marketplace contexts-by-provider create
datasphere marketplace contexts-by-provider read
datasphere marketplace contexts-by-provider update
datasphere marketplace contexts-by-provider overwrite
datasphere marketplace contexts-by-provider delete
datasphere marketplace contexts-by-provider change-lifecycle-status
datasphere marketplace contexts-by-provider join
datasphere marketplace contexts-by-provider leave
datasphere marketplace contexts-by-provider keys list
datasphere marketplace contexts-by-provider keys generate
datasphere marketplace contexts-by-provider keys delete
## Prerequisites
To manage contexts on the command line, you must have a scoped role that grants you access to a space with the following
privileges:
Data Warehouse General (-R------) - To access SAP Datasphere.
Data Warehouse Data Builder (CRUD----) - To create, edit and delete contexts.
The DW Modeler scoped role template, for example, grants these privileges.For more information, see Privileges and Permissions
and Standard Roles Delivered with SAP Datasphere.
"from": "2023-02-16T16:20:20.698Z",
"to": "2023-02-16T16:20:20.698Z",
"isLocked": false,
"isPublished": false
## }
## 3/25/26, 8:00 AM
52This is custom documentation. For more information, please visit SAP Help Portal.

You must, in addition:
Install the datasphere command line interface (see Install or Update the SAP Datasphere Command Line Interface).
Log in to your SAP Datasphere tenant (see Log into the Command Line Interface via an OAuth Client).
Use contexts to restrict the visibility of your data provider profile and your data products to selected users only. For more
information about Data Marketplace contexts, see Using Contexts to Realize Public, Private, and Internal Offers.
datasphere marketplace contexts-by-provider list
Returns a list of contexts for a data provider.
ParameterDescription
--accept <accept>Format to return the content in.
## Choices:
application/vnd.sap.marketplace.contexts.list+json
## (default)
application/vnd.sap.marketplace.contexts.details+json
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace contexts-by-provider create
Creates a new context for a specified data provider.
Specify the full path to the input .json file, for example C:\temp\mycontextdefinition.json.
The new context is created in status Draft. You can activate the context with the command datasphere marketplace
context-by-provider change-lifecycle-status.
datasphere marketplace contexts-by-provider list
datasphere marketplace contexts-by-provider create
## 3/25/26, 8:00 AM
53This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing your
context definition.
--input <input>Specifies input as string to use for the command (optional).
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace contexts-by-provider read
Lists the properties of a context for a specific data provider. You must specify the context UUID and the data provider UUID.
ParameterDescription
--context-identifier <context-identifier>Context UUID.
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
datasphere marketplace contexts-by-provider update
Updates selected properties of a specified context.
datasphere marketplace contexts-by-provider read
datasphere marketplace contexts-by-provider update
## 3/25/26, 8:00 AM
54This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--file-path <path>Enter a path to a file with a .json extension containing your
context definition.
--input <input>Specifies input as string to use for the command (optional).
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--context-identifier <context-identifier>Context UUID.
datasphere marketplace contexts-by-provider overwrite
Overwrites all properties of the specified context with the provided data in the context definition file.
ParameterDescription
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--context-identifier <context-identifier>Context UUID.
--file-path <path>Enter a path to a file with a .json extension containing your
context definition.
--input <input>Specifies input as string to use for the command (optional).
datasphere marketplace contexts-by-provider delete
Deletes an existing context of a specified data provider.
datasphere marketplace contexts-by-provider overwrite
## 3/25/26, 8:00 AM
55This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--context-identifier <context-identifier>Context UUID.
datasphere marketplace contexts-by-provider change-lifecycle-status
Changes the lifecycle status of a context to Active. A newly created context is automatically set to status Draft: before consumers
can use their activation keys to join a context in the Data Marketplace, you have to activate the context.
ParameterDescription
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--context-identifier <context-identifier>Context UUID.
datasphere marketplace contexts-by-provider join
With this command you join an existing context. After joining you can see all data products listed in this context.
datasphere marketplace contexts-by-provider delete
datasphere marketplace contexts-by-provider change-lifecycle-status
datasphere marketplace contexts-by-provider join
## 3/25/26, 8:00 AM
56This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--file-path <path>Enter a path to a file with a .json extension containing your
context definition.
--input <input>Specifies input as string to use for the command (optional).
datasphere marketplace contexts-by-provider leave
With this command you leave a context. If you leave a context, you won't be able to see the data products listed in this context
anymore.
ParameterDescription
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--file-path <path>Enter a path to a file with a .json extension containing your
context definition.
--input <input>Specifies input as string to use for the command (optional).
datasphere marketplace contexts-by-provider keys list
Returns a list of all the existing activation keys for a specified context.
datasphere marketplace contexts-by-provider leave
datasphere marketplace contexts-by-provider keys list
## 3/25/26, 8:00 AM
57This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--context-identifier <context-identifier>Context UUID.
datasphere marketplace contexts-by-provider keys generate
Generates activation keys for a specified context.
ParameterDescription
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--context-identifier <context-identifier>Context UUID.
--file-path <path>Enter a path to a file with a .json extension containing your
context definition.
--input <input>Specifies input as string to use for the command (optional).
datasphere marketplace contexts-by-provider keys delete
Deletes an activation key from a specified context.
datasphere marketplace contexts-by-provider keys generate
datasphere marketplace contexts-by-provider keys delete
## 3/25/26, 8:00 AM
58This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--provider-identifier <provider-identifier>Provider identifier.
You can either:
Provide the UUID of the data provider or of the content
aggregator.
Provide the UUID of a content aggregator and a
contentAggregatorProviderID separated by a colon.
## Example: List [ "0b0dfe8e-f974-407d-8987-
## 6d863b2c5e83", "f97dfe8e-f9a4-4d2d-8187-
ed863bdc5e88:rubix-b2b-risk-assessment-amp-
monitoring-solutions-all-cou-rubix-data-sciences" ]”
--context-identifier <context-identifier>Context UUID.
--file-path <path>Enter a path to a file with a .json extension containing your
context definition.
--input <input>Specifies input as string to use for the command (optional).
## The Context Definition File Format
The properties of a context definition are set and retrieved in the space definition file format and stored as a .json file.
A context definition file must not exceed 25MB, and can contain the following information:
## Context Properties
Users with the DW Modeler role can create contexts and set any context properties (see Manage Data Marketplace Contexts via
the Command Line) using the following syntax:
Parameters are set as follow:
##  Sample Code
## {
"contextOwnerUUID": "<string>",
"contextUUID": "<string>",
"contextType": "<string>",
"contextName": "<string>",
## "description": "<string>",
## "logo": {
## "name": "<string>",
"blobData": "<string>",
"mimeType": "<string>"
## },
## "status": "<string>",
## "domains": ["<string>", "<string>", ...],
## }
## 3/25/26, 8:00 AM
59This is custom documentation. For more information, please visit SAP Help Portal.

Technical ParameterMapped Name of License Parameter used
in Data Sharing Cockpit
## Description
<contextOwnerUUID> Enter the unique identifier of the context
owner (string in UUID format).
<contextUUID> Enter the unique identifier of the context
(string in UUID format).
<contextType>TypeSelect one of the following types (string):
## Public Data Marketplace:
<PublicDataMarketplace>
Data Shop: <DataShop>
## Private Data Products:
<PrivateDataProducts>
## Private Data Exchange:
<PrivateDataExchange>
## Internal Data Marketplace:
<InternalDataMarketPlace>
<contextName>NameEnter a unique name for the context
## (string).
<description>DescriptionEnter a description for the context (string).
<logo> Define the logo of the context. It is an object
with the following properties:
<name>: the file name of the image,
including its extension (string).
<blobData>: the Base64 encoded
data of the image (string).
<mimeType> the MIME type of the
image (string). Possible values:
## <image/jpeg>, <image/png>,
## <image/bmp>, <image/gif>,
## <image/svg+xml>, <image/tiff>.
<status> Define the status of the context (string):
<Draft>, <Active>, <Expired>.
<domains>DomainsEnter one or more domains (array of
strings, each string representing a domain).
For example, the following code snippet defines a new context:
##  Sample Code
## {
"contextOwnerUUID": "66c9b1e6-1d84-4f1d-8f98-1c1e26f54b8d",
"contextUUID": "b7e4e6a3-4e1c-4e8f-a7a8-6e1e26f54b8d",
"contextType": "PrivateDataExchange",
"contextName": "My Context",
## 3/25/26, 8:00 AM
60This is custom documentation. For more information, please visit SAP Help Portal.

Use the .json file format to store the context definition. It is needed for the upload which is part of the create command for
example.
You can find more information on contexts in the Data Provider's Guide under Using Contexts to Realize Public, Private, and
## Internal Offers.
"description": "My Context Description",
## “logo”: {
“name”:”My_file.jpg”,
“blobData”: ”YXNkYXNkYXNkc2RhZA==",
“mimeType”:”image/jpeg”
## },
"status": "Draft",
## "domains": ["example.com", "anotherexample.com"]
## }
## 3/25/26, 8:00 AM
61This is custom documentation. For more information, please visit SAP Help Portal.