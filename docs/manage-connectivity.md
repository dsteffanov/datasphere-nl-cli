
## Manage Connectivity via the Command Line
Users with an administrator role can use the datasphere command line interface to manage TLS server certificates. Users with
an integrator role can list, read, validate, and delete connections and can, additionally, create and edit connections for specific
connection types.
ObjectsCommand
Certificatesdatasphere configuration certificates
See Managing TLS Server Certificates via the Command Line.
Connectionsdatasphere spaces connections
See Managing Connections via the Command Line.
Managing TLS Server Certificates via the Command Line
You can use the datasphere command line interface to list, upload, and delete TLS server certificates.
This topic contains the following sections:
## Prerequisites
List TLS Certificates
Upload TLS Certificates
Delete TLS Certificates
## Prerequisites
To manage TLS Server Certificates on the command line, you must have a global role that grants you the following privileges:
Data Warehouse General (-R------) - To access SAP Datasphere.
System Information (-RU-----) - To access the Configuration area in the System tool.
The DW Administrator role template, for example, grants these privileges. For more information, see Privileges and Permissions
and Standard Roles Delivered with SAP Datasphere.
You must, in addition:
Install the datasphere command line interface (see Install or Update the SAP Datasphere Command Line Interface).
Log in to your SAP Datasphere tenant (see Log into the Command Line Interface via an OAuth Client).
To browse the available commands, enter the following and press Return:
For information about managing certificates in SAP Datasphere, see Manage Certificates for Connections.
datasphere configuration certificates
## 3/25/26, 8:01 AM
2This is custom documentation. For more information, please visit SAP Help Portal.

List TLS Certificates
You can list all TLS server certificates uploaded to SAP Datasphere.
Enter the following command and press Return:
Upload TLS Certificates
You can upload a TLS server certificate.
Enter the following command and press Return:
Complete the parameters as follows:
ParameterDescription
## --description
## <description>
Enter a description to provide intelligible information on the certificate, for example to point out to
which connection type the certificate applies.
--file-path<path>[optional] Enter a path to a certificate file with a supported file extension - .pem (privacy-enhanced
mail), .crt, or .cer.
--input <input>[optional] Provide your certificate definition in stringified json format instead of via the --file-path
option.
For example, to upload a TLS Server certificate for SAP SuccessFactors connections, enter:
Delete TLS Certificates
You can delete a certificate.
Enter the following command and press Return:
Complete the parameters as follows:
ParameterDescription
## --fingerprint
## <fingerprint>
Enter the fingerprint of the certificate that you want to delete.
You can retrieve the fingerprint via the command datasphere configuration certificates
list.
datasphere configuration certificates list
datasphere configuration certificates upload
## --description <description>
## --file-path<path> | --input <input>
datasphere configuration certificates upload --description SAP Success Factors --file-path MySAPSuc
datasphere configuration certificates delete
## --fingerprint <fingerprint>
## 3/25/26, 8:01 AM
3This is custom documentation. For more information, please visit SAP Help Portal.

Managing Connections via the Command Line
You can use the datasphere command line interface to read, list, validate, create, edit, and delete connections.
This topic contains the following sections:
## Prerequisites
Connection Types Supported for Creating and Editing Connections
List Connections in a Space
## Read Connection Details
## Create Connections
## Validate Connections
## Edit Connections
## Delete Connections
## Prerequisites
To work with connections on the command line, you must have a scoped role that grants you access to a space with the following
privileges:
Data Warehouse General (-R------) - To access SAP Datasphere.
Data Warehouse Connection (CRUD----) - To create, edit, validate, or delete a connection.
Space Files (CRUD----) - To create, read, update, and delete objects in your spaces.
The DW Space Administrator and DW Integrator role templates, for example, grant these privileges. For more information, see
Privileges and Permissions and Standard Roles Delivered with SAP Datasphere.
To specify another location ID than the default location when using Cloud Connector for your connection, you must have a role that
grants the following privilege:
Connection (-R------)
If you need to select a location ID, ask your tenant administrator to assign your user to a global role (with license type SAP
Datasphere) that includes the Connection.Read privilege. For more information, see Privileges and Permissions and Standard
Roles Delivered with SAP Datasphere.
You must, in addition:
Install the datasphere command line interface (see Install or Update the SAP Datasphere Command Line Interface).
Log in to your SAP Datasphere tenant (see Log into the Command Line Interface via an OAuth Client).
To browse the available commands, enter the following and press Return:
For information about working with connections in SAP Datasphere, see Integrating Data via Connections.
datasphere spaces connections
## 3/25/26, 8:01 AM
4This is custom documentation. For more information, please visit SAP Help Portal.

Connection Types Supported for Creating and Editing Connections
Creating and editing connections via the command line is supported for the following connection types:
Connection TypeType ID in the Command LineMore Information
Amazon AthenaATHENAAmazon Athena (Connection Definition File Format)
Amazon RedshiftREDSHIFTAmazon Redshift (Connection Definition File Format)
Amazon Simple Storage ServiceS3Amazon Simple Storage Service (Connection Definition File
## Format)
Apache KafkaKAFKAApache Kafka (Connection Definition File Format)
Cloud Data IntegrationCDICloud Data Integration (Connection Definition File Format)
ConfluentCONFLUENTConfluent (Connection Definition File Format)
Generic JDBCGENERICJDBCGeneric JDBC (Connection Definition File Format)
Generic ODataODATAGeneric OData (Connection Definition File Format)
Generic SFTPSFTPGeneric SFTP (Connection Definition File Format)
Google BigQueryBIGQUERYGoogle BigQuery (Connection Definition File Format)
Google Cloud StorageGCSGoogle Cloud Storage (Connection Definition File Format)
Hadoop Distributed File SystemHDFSHadoop Distributed File System (Connection Definition File
## Format)
Microsoft Azure Blob StorageWASBMicrosoft Azure Blob Storage (Connection Definition File Format)
## Microsoft Azure Data Lake
## Store Gen2
ADLMicrosoft Azure Data Lake Store Gen2 (Connection Definition File
## Format)
Microsoft Azure SQL DatabaseAZURESQLMicrosoft Azure SQL Database (Connection Definition File Format)
Microsoft SQL ServerMSSQLMicrosoft SQL Server (Connection Definition File Format)
OracleORACLEDBOracle (Connection Definition File Format)
SAP ABAPABAPSAP ABAP (Connection Definition File Format)
SAP BWSAPBWSAP BW (Connection Definition File Format)
SAP BW⁄4HANA Model TransferSAPBWMODELTRANSFERSAP BW⁄4HANA Model Transfer (Connection Definition File
## Format)
SAP ECCSAPECCSAP ECC (Connection Definition File Format)
SAP HANAHANASAP HANA (Connection Definition File Format)
SAP HANA Cloud, Data Lake
## Files
HDL_FILESSAP HANA Cloud, Data Lake Files (Connection Definition File
## Format)
SAP HANA Cloud, Data Lake
## Relational Engine
HDLDBSAP HANA Cloud, Data Lake Relational Engine (Connection
## Definition File Format)
SAP SuccessFactorsSAPSFSAP SuccessFactors (Connection Definition File Format)
## 3/25/26, 8:01 AM
5This is custom documentation. For more information, please visit SAP Help Portal.

Connection TypeType ID in the Command LineMore Information
SAP S/4HANA CloudSAPS4HANACLOUDSAP S/4HANA Cloud (Connection Definition File Format)
SAP S/4HANA On-PremiseSAPS4HANAOPSAP S/4HANA On-Premise (Connection Definition File Format)
List Connections in a Space
You can list all the connections in a space and optionally write the output to a file.
Enter the following command and press Return:
Complete the parameters as follows:
ParameterDescription
--space <space>Enter the Space ID of the space.
--accept <accept>[optional] Specify the format to return the connections definition in. You can choose between:
## "application/vnd.sap.datasphere.space.connections.list+json" - [default]
## "application/vnd.sap.datasphere.space.connections.details+json"
--details[optional] List the connections with all their details except for credentials.
--name[optional] List only the connections' technical names.
--features[optional] List the connections with their technical names and their information about enabled and
disabled features.
--top <n>[optional] List only the first <n> connections (according to their creation date), up to a maximum of
## 200.
## Default: 10
--skip <n>[optional] Skip the first <n> connections.
## Default: 0
--output <file>.json[optional] Enter a path to a .json file to write the output to.
If you do not include this option, the output will be printed to the command line.
For example, to list all the connections in space MySpace showing their technical and business names as well as their type id,
creation date, creator, and replication status and write them to a file, enter:
datasphere spaces connections list
## --space <space>
## [--accept <accept>]
## [--details]
## [--name]
## [--features ]
## [--top <n>]
## [--skip <n>]
[--output file.json]
## 3/25/26, 8:01 AM
6This is custom documentation. For more information, please visit SAP Help Portal.

## Read Connection Details
You can read the JSON definition of a connection (without its credentials) in a space and optionally write the output to a file.
Enter the following command and press Return:
Complete the parameters as follows:
ParameterDescription
--space <space>Enter the Space ID of the space.
--name <name>[optional] Enter the technical name of the connection.
--output <file>.json[optional] Enter a path to a .json file to write the output to.
If you do not include this option, the output will be printed to the command line.
For example, to read the definition of the connection MyConnection in space MySpace write it to the default file name, enter:
## Create Connections
You can create a connection in a space by providing a definition in a JSON file or an input string. For an overview of supported
connection types and information about the required file format, see Connection Types Supported for Creating and Editing
## Connections.
Enter the following command and press Return:
Complete the parameters as follows:
ParameterDescription
--space <space>Enter the Space ID of the space.
## --type-id <connection
type id>
Enter the connection type id (see Connection Types Supported for Creating and Editing Connections).
--file-path<path>[optional] Enter a path to a file with a .json extension containing your connection definition.
datasphere spaces connections list --space MySpace --output MySpaceConnections.json
datasphere spaces connections get
## --space <space>
## --name <name>
[--output file.json]
datasphere spaces connections list --space MySpace --name MyConnection --output MySpaceConnections.
datasphere spaces connections create
## --space <space>
--type-id <connection type id>
## --file-path<path> | --input <input>
## 3/25/26, 8:01 AM
7This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--input <input>[optional] Provide your connection definition in stringified json format instead of via the --file-
path option.
For example, to create the SAP SuccessFactors connection MyConnection in space MySpace, enter:
## Validate Connections
You can validate a connection in a space.
Enter the following command and press Return:
Complete the parameters as follows:
ParameterDescription
--space <space>Enter the Space ID of the space.
--name <name>Enter the technical name of the connection.
For example, to validate the connection MyConnection in space MySpace, enter:
## Edit Connections
You can edit a connection in a space by providing a new definition in a JSON file or an input string. For an overview of supported
connection types and information about the required file format, see Connection Types Supported for Creating and Editing
## Connections.
Enter the following command and press Return:
Complete the parameters as follows:
datasphere spaces connections create --space MySpace --type-id SAPSF --file-path MySFConnectionDefi
datasphere spaces connections validate
## --space <space>
## --name <name>
datasphere spaces connections validate --space MySpace --name MyConnection
##  Note
The update file must include the existing optional parameters that you have used when creating the connection, otherwise the
parameters will be set to their default values.
datasphere spaces connections edit
## --space <space>
## --name <name>
## --file-path<path> | --input <input>
## 3/25/26, 8:01 AM
8This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--space <space>Enter the Space ID of the space.
--name <name>Enter the technical name of the connection.
--file-path<path>[optional] Enter a path to a file with a .json extension containing your connection definition.
--input <input>[optional] Provide your connection definition in stringified json format instead of via the --file-
path option.
For example, to edit the SAP SuccessFactors connection MyConnection in space MySpace, enter:
## Delete Connections
You can delete a connection in a space.
Enter the following command and press Return:
Complete the parameters as follows:
ParameterDescription
--space <space>Enter the Space ID of the space.
--name <name>Enter the technical name of the connection.
--force[optional] Suppress the Confirm Deletion dialog and delete the connection without confirmation.
For example, to delete the connection MyConnection in space MySpace and suppress the Confirm Deletion dialog, enter:
Amazon Athena (Connection Definition File Format)
Amazon Athena connection properties are set and retrieved in the connection definition file format and stored as a .json file. A
connection definition file must not exceed 25MB.
Users with the DW Integrator role can create Amazon Athena connections and set any connections properties (see Amazon
Athena Connections) using connection type specific syntax. To obtain detailed information about the connection syntax, you can
read an appropriate connection from your space and write the output to a file using the --get option (see Read Connection
## Details).
Example syntax:
datasphere spaces connections edit --space MySpace --name MySFConnection --file-path MySFConnection
datasphere spaces connections delete
## --space <space>
## --name <name>
## [--force]
datasphere spaces connections delete --space MySpace --name MyConnection --force
## 3/25/26, 8:01 AM
9This is custom documentation. For more information, please visit SAP Help Portal.

Parameters are set as follows:
ParameterConnection PropertyDescription
nameTechnical Name[required] Enter the technical name of the connection. The technical name can
only contain alphanumeric characters and underscores (_). It cannot start or end
with underscore (_). The name must be unique within the space.
regionRegion[required] Enter the AWS region in your Amazon Athena regional endpoint that
you use to make your requests. For example, us-west-2.
workgroupWorkgroup[required] Enter the name of the workgroup. Amazon Athena uses workgroups to
control query access and costs. The default workgroup is primary.
authTypen/a[required] Enter APIKey.
accessKeyAccess Key[required] Enter the access key ID of the user that the application must use to
authenticate.
secretKeySecret Key[required] Enter the secret access key of the user that the application must use
to authenticate.
businessNameBusiness Name[optional] Enter a descriptive name to help users identify the object. This name
can be changed at any time.
descriptionDescription[optional] Provide more information to help users understand the object.
packagePackage[optional] Enter an existing package to facilitate transport between tenants (see
## Transporting Content Between Tenants).
Default value: none
Amazon Redshift (Connection Definition File Format)
##  Sample Code
## {
"name": "<technical name>",
## "region": "us-east-2",
## "workgroup": "primary",
"authType": "APIKey",
"accessKey": "<access key>",
"secretKey": "<secret key>"
## }
##  Note
Once the object is saved, the technical name can no longer be modified.
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
## 3/25/26, 8:01 AM
10This is custom documentation. For more information, please visit SAP Help Portal.

Amazon Redshift connection properties are set and retrieved in the connection definition file format and stored as a .json file. A
connection definition file must not exceed 25MB.
Users with the DW Integrator role can create Amazon Redshift connections and set any connections properties (see Amazon
Redshift Connections) using connection type specific syntax. To obtain detailed information about the connection syntax, you can
read an appropriate connection from your space and write the output to a file using the --get option (see Read Connection
## Details).
Example syntax:
Amazon Simple Storage Service (Connection Definition File
## Format)
Amazon Simple Storage Service connection properties are set and retrieved in the connection definition file format and stored as
a .json file. A connection definition file must not exceed 25MB.
Users with the DW Integrator role can create Amazon Simple Storage Service connections and set any connections properties
(see Amazon Simple Storage Service Connections) using connection type specific syntax. To obtain detailed information about the
connection syntax, you can read an appropriate connection from your space and write the output to a file using the --get option
## (see Read Connection Details).
Example syntax with parameters for encryption with AWS key management service key::
##  Sample Code
## {
"authType": "Basic",
"name": "<technical name>",
"databaseName": "<database name>",
"host": "<host name>",
"port": "<port number>",
## "security": {
"useSSL": "true",
"validateCertificate": "true"
## },
"username":"<user name>",
## "password": "<password>",
"remoteTables": {
"dataProvisioningAgent": "<Data Provisioning Agent name>"
## }
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"name": "<technical name>",
"authType": "<description>",
## 3/25/26, 8:01 AM
11This is custom documentation. For more information, please visit SAP Help Portal.

Example syntax with parameters for S3-managed encryption and using Assume Role::
Apache Kafka (Connection Definition File Format)
Apache Kafka connection properties are set and retrieved in the connection definition file format and stored as a .json file. A
connection definition file must not exceed 25MB.
Users with the DW Integrator role can create Apache Kafka connections and set any connections properties (see Apache Kafka
Connections) using connection type specific syntax. To obtain detailed information about the connection syntax, you can read an
appropriate connection from your space and write the output to a file using the --get option (see Read Connection Details).
Example syntax with parameters for authentication type Kerberos with Username and Password::
## "protocol": "https",
"endpoint": "<URL of the Amazon S3 server without protocol prefix>",
"accessKey": "<access key>",
"secretKey": "<secret key>",
"rootPath": "<root path starting with character slash>",
"encryptionKeyType": "AWS-KMS",
"encryptionKeyARN": "<KMS key ARN>",
"assumeRole": "true",
"roleARN": "<role ARN>",
"serverSideEncryption": "true",
"durationSeconds": 3000
## }
##  Sample Code
## {
"name": "<technical name>",
## "description": "<description>",
"authType": "APIKey",
## "protocol": "https",
"endpoint": "<URL of the Amazon S3 server without protocol prefix>",
"accessKey": "<access key>",
"secretKey": "<secret key>",
"rootPath": "<root path starting with character slash>",
"encryptionKeyType": "S3-MANAGED",
"assumeRole": "true",
"roleARN": "<role ARN>",
"serverSideEncryption": "true",
"roleSessionName": "<name to uniquely identify the assumed role session>",
"durationSeconds": 3600,
"externalId": "<external ID>",
"rolePolicy": "<IAM policy in JSON format>"
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
## 3/25/26, 8:01 AM
12This is custom documentation. For more information, please visit SAP Help Portal.

Example syntax with parameters for an Apache Kafka cluster that is behind the firewall and no authentication::
Cloud Data Integration (Connection Definition File Format)
Cloud Data Integration connection properties are set and retrieved in the connection definition file format and stored as a .json
file. A connection definition file must not exceed 25MB.
Users with the DW Integrator role can create Cloud Data Integration connections and set any connections properties (see Cloud
Data Integration Connections) using connection type specific syntax. To obtain detailed information about the connection syntax,
you can read an appropriate connection from your space and write the output to a file using the --get option (see Read
## Connection Details).
Example syntax with parameters for basic authentication::
##  Sample Code
## {
"KAFKABrokers": "<comma-separated list of brokers in the format host:port>",
"name": "<technical name>",
"authType": "SASLKerberosNamedUser",
"username": "<user name>",
## "password": "<password>",
"kerberosConfig": "<content of the krb5.conf configuration file>",
"kerberosRealm": "<realm defined for the Kafka Kerberos broker>",
"kerberosServiceName": "<Kerberos service used by the Kafka broker>",
## "mtls": "false"
## }
##  Sample Code
## {
"KAFKABrokers":"<comma-separated list of brokers in the format host:port>",
"name": "<technical name>",
"authType": "NoAuth",
"cloudConnector": {
"useCloudConnector": "true",
"cloudConnectorLocation": "",
"virtualDestination": "auto"
## },
## "tls": "false"
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"name": "<technical name>",
## 3/25/26, 8:01 AM
13This is custom documentation. For more information, please visit SAP Help Portal.

Example syntax with parameters for authentication with X.509 client certificates::
Confluent (Connection Definition File Format)
Confluent connection properties are set and retrieved in the connection definition file format and stored as a .json file. A
connection definition file must not exceed 25MB.
Users with the DW Integrator role can create Confluent connections and set any connections properties (see Confluent
Connections) using connection type specific syntax. To obtain detailed information about the connection syntax, you can read an
appropriate connection from your space and write the output to a file using the --get option (see Read Connection Details).
Example syntax with parameters for Confluent Cloud::
"businessName": "<business name>",
"authType": "Basic",
"username":"<user name>",
## "password":"<password>",
"url":"<protocol>://<host><service path>",
"remoteTables": {
"dataProvisioningAgent": "<Data Provisioning Agent name>"
## }
## }
##  Sample Code
## {
"name": "<technical name>",
"businessName": "<business name>",
"authType": "ClientCertificate",
"x509ClientCertificate": "-----BEGIN CERTIFICATE-----...-----END CERTIFICATE-----",
"x509ClientPrivateKey": "-----BEGIN PRIVATE KEY-----...-----END PRIVATE KEY-----",
"url":"<protocol>://<host><service path>",
"remoteTables": {
"dataProvisioningAgent": "<Data Provisioning Agent name>"
## }
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"name": "<technical name>",
## "description": "<description>",
"systemType": "confluentCloud",
"authType": "PLAIN",
"KAFKABrokers":"<comma-separated list of brokers in the format host:port>",
"username": "<user name>",
## 3/25/26, 8:01 AM
14This is custom documentation. For more information, please visit SAP Help Portal.

Example syntax with parameters for Confluent Platform::
## "password": "<password>",
"schemaRegistry": {
"url": "<URL of the Schema Registry service in the format protocol://host:port>",
"authType": "Basic",
"username": "<user name>",
## "password": "<password>"
## }
## }
##  Sample Code
## {
"name": "<technical name>",
## "description": "<description>",
"systemType": "confluentPlatform",
"KAFKABrokers": "<comma-separated list of brokers in the format host:port>",
"cloudConnector": {
"useCloudConnector": "true",
"cloudConnectorLocation": "",
"virtualDestination": "manual",
"virtualHost": "<virtual host in Cloud Connector>",
"virtualPort": "<virtual port in Cloud Connector>"
## },
"authType": "SASLKerberosKeytab",
"username": "<user name used to connect to the Kerberos service>",
"kerberosConfig": "<content of the krb5.conf configuration file>",
"kerberosRealm": "<realm defined for the Kafka Kerberos broker>",
"kerberosServiceName": "<Kerberos service used by the Kafka broker>",
"kerberosKeyTab": "<content of keytab file>",
"clientKey": "-----BEGIN PRIVATE KEY-----...-----END CERTIFICATE-----",
## "mtls": "true",
"schemaRegistry": {
"url": "<URL of the Schema Registry service in the format protocol://host:port>",
"authType": "Basic",
"username": "<user name used to connect to the Schema Registry>",
## "password": "<password>",
"cloudConnector": {
"useCloudConnector": "true",
"cloudConnectorLocation": "",
"virtualDestination": "manual",
"virtualHost": "<Schema Registry virtual host in Cloud Connector>",
"virtualPort": "<Schema Registry virtual port in Cloud Connector>"
## }
## }
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
## 3/25/26, 8:01 AM
15This is custom documentation. For more information, please visit SAP Help Portal.

Generic JDBC (Connection Definition File Format)
Generic JDBC connection properties are set and retrieved in the connection definition file format and stored as a .json file. A
connection definition file must not exceed 25MB.
Users with the DW Integrator role can create Generic JDBC connections and set any connections properties (see Generic JDBC
Connections) using connection type specific syntax. To obtain detailed information about the connection syntax, you can read an
appropriate connection from your space and write the output to a file using the --get option (see Read Connection Details).
Example syntax:
Generic OData (Connection Definition File Format)
Generic OData connection properties are set and retrieved in the connection definition file format and stored as a .json file. A
connection definition file must not exceed 25MB.
Users with the DW Integrator role can create Generic OData connections and set any connections properties (see Generic OData
Connections) using connection type specific syntax. To obtain detailed information about the connection syntax, you can read an
appropriate connection from your space and write the output to a file using the --get option (see Read Connection Details).
Example syntax with parameters for OData V2 and OAuth 2.0 authentication with Client Credentials grant type:
##  Sample Code
## {
"name": "<technical name>",
"businessName": "<business name>",
"driverClass":"<DBC driver class for the database you are using>",
"url":"<URL for the JDBC driver>",
"username":"<user name>",
## "password":"<password>",
"authType": "Basic",
"remoteTables": {
"dataProvisioningAgent": "<Data Provisioning Agent name>"
## }
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"name": "<technical name>",
"businessName": "<business name>",
## "description": "<description>",
"url":"<OData service provider URL>",
"version":"V2",
"authType":"OAuth2",
"oauth2GrantType": "client_credentials",
## 3/25/26, 8:01 AM
16This is custom documentation. For more information, please visit SAP Help Portal.

Example syntax with parameters for OData V4 , OAuth 2.0 authentication with Client Credentials grant type, and custom HTTP
header:
Generic SFTP (Connection Definition File Format)
Generic SFTP connection properties are set and retrieved in the connection definition file format and stored as a .json file. A
connection definition file must not exceed 25MB.
Users with the DW Integrator role can create Generic SFTP connections and set any connections properties (see Generic SFTP
Connections) using connection type specific syntax. To obtain detailed information about the connection syntax, you can read an
appropriate connection from your space and write the output to a file using the --get option (see Read Connection Details).
Example syntax with parameters for an SFTP server in the public cloud with basic authentication:
"oauth2TokenEndpoint":"<API endpoint to use to request an access token>",
"clientId":"<client id>",
"clientSecret":"<client secret>"
## }
##  Sample Code
## {
"name": "<technical name>",
"businessName": "<business name>",
## "description": "<description>",
"url": "<OData service provider URL>",
"version": "V4",
"authType":"OAuth2",
"oauth2GrantType": "client_credentials",
"oauth2TokenEndpoint": "<API endpoint to use to request an access token>",
"oauth2TokenRequestContentType": "json",
"oauth2Scope":"<string>",
"clientId": "<client id>",
"clientSecret": "<client secret>",
"httpHeaders":[{ "name": "<header name>", "value": "<header value>" }]
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"name": "<technical name>",
## "category": "cloud",
"host":"<host name of the SFTP server>",
"port":"<port number of the SFTP server>",
"hostKey":"<public SSH host key (public key of the SFTP server, not the key fingerprint)>",
"authType":"Basic",
## 3/25/26, 8:01 AM
17This is custom documentation. For more information, please visit SAP Help Portal.

Example syntax with parameters for an SFTP server in your local network:
Google BigQuery (Connection Definition File Format)
Google BigQuery connection properties are set and retrieved in the connection definition file format and stored as a .json file. A
connection definition file must not exceed 25MB.
Users with the DW Integrator role can create Google BigQuery connections and set any connections properties (see Google
BigQuery Connections) using connection type specific syntax. To obtain detailed information about the connection syntax, you
can read an appropriate connection from your space and write the output to a file using the --get option (see Read Connection
## Details).
Example syntax with parameters for a BigQuery project enabling datasets from the EU location additionally to Google's default
location:
"username":"<user name>",
## "password":"<password>"
## }
##  Sample Code
## {
"name": "<technical name>",
## "description": "<description>",
## "category": "onpremise",
"host":"<host name of the SFTP server>",
"port":"<port number of the SFTP server>",
"hostKey":"<public SSH host key (public key of the SFTP server, not the key fingerprint)>",
"rootPath": "<root path starting with character slash>",
"authType":"SSH",
"user": "<user name>",
"key": "-----BEGIN RSA PRIVATE KEY-----...-----END RSA PRIVATE KEY-----\n",
## "passphrase": "<passphrase>",
"cloudConnector": {
"useCloudConnector": "true",
"cloudConnectorLocation": "",
"virtualDestination": "auto"
## }
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"name": "<technical name>",
"businessName": "<business name>",
"authType": "APIKey",
## 3/25/26, 8:01 AM
18This is custom documentation. For more information, please visit SAP Help Portal.

Google Cloud Storage (Connection Definition File Format)
Google Cloud Storage connection properties are set and retrieved in the connection definition file format and stored as a .json
file. A connection definition file must not exceed 25MB.
Users with the DW Integrator role can create Google Cloud Storage connections and set any connections properties (see Google
Cloud Storage Connections) using connection type specific syntax. To obtain detailed information about the connection syntax,
you can read an appropriate connection from your space and write the output to a file using the --get option (see Read
## Connection Details).
Example syntax:
Hadoop Distributed File System (Connection Definition File
## Format)
Hadoop Distributed File System connection properties are set and retrieved in the connection definition file format and stored as a
.json file. A connection definition file must not exceed 25MB.
Users with the DW Integrator role can create Hadoop Distributed File System connections and set any connections properties
(see Hadoop Distributed File System Connections) using connection type specific syntax. To obtain detailed information about the
connection syntax, you can read an appropriate connection from your space and write the output to a file using the --get option
## (see Read Connection Details).
Example syntax:
"project": "<ID of the Google Cloud project>",
"location": "Europe",
"key": "<content of the json key file that is used for authentication>"
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"name": "<technical name>",
"authType": "APIKey",
"project": "<ID of the Google Cloud project>",
"rootPath": "<root path starting with character slash>",
"key": "<content of the json key file that is used for authentication>"
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
## 3/25/26, 8:01 AM
19This is custom documentation. For more information, please visit SAP Help Portal.

Microsoft Azure Blob Storage (Connection Definition File Format)
Microsoft Azure Blob Storage connection properties are set and retrieved in the connection definition file format and stored as a
.json file. A connection definition file must not exceed 25MB.
Users with the DW Integrator role can create Microsoft Azure Blob Storage connections and set any connections properties (see
Microsoft Azure Blob Storage Connections) using connection type specific syntax. To obtain detailed information about the
connection syntax, you can read an appropriate connection from your space and write the output to a file using the --get option
## (see Read Connection Details).
Example syntax:
##  Sample Code
## {
"name": "<technical name>",
"authType": "Kerberos",
"endpoint": "WEBHDFS",
"host": "<host name>",
"port": "<port number>",
"rootPath": "<root path>",
"username": "<user name>",
"krb5Conf": "krb5Conf",
"kerberosKeyTab": "<content of keytab file>",
## "custom": {
"useCustomParameters": "false"
## }
## }

##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"authType": "SharedKey",
"name": "<technical name>",
## "protocol": "wasbs",
"rootPath": "<root path starting with character slash>",
"accountKey": "<account key>",
"accountName": "<account name>",
"endpointSuffix": "core.windows.net"
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
## 3/25/26, 8:01 AM
20This is custom documentation. For more information, please visit SAP Help Portal.

Microsoft Azure Data Lake Store Gen2 (Connection Definition
## File Format)
Microsoft Azure Data Lake Store Gen2 connection properties are set and retrieved in the connection definition file format and
stored as a .json file. A connection definition file must not exceed 25MB.
Users with the DW Integrator role can create Microsoft Azure Data Lake Store Gen2 connections and set any connections
properties (see Microsoft Azure Data Lake Store Gen2 Connections) using connection type specific syntax. To obtain detailed
information about the connection syntax, you can read an appropriate connection from your space and write the output to a file
using the --get option (see Read Connection Details).
Example syntax with parameters for OAuth 2.0 authentication with grant type Client Credentials with X.509 Client Certificate:
Example syntax with parameters for OAuth 2.0 authentication with grant type User Name and Password:
Microsoft Azure SQL Database (Connection Definition File
## Format)
Microsoft Azure SQL Database connection properties are set and retrieved in the connection definition file format and stored as a
.json file. A connection definition file must not exceed 25MB.
##  Sample Code
## {
"name": "<technical name>",
"authType": "OAuth2",
"clientSecret": "<client secret>",
"clientId": "<client id>",
"oauth2TokenEndpoint": "<token endpont to use to request an access token>",
"oauth2GrantType": "client_credentials",
"accountName": "<storage account name>"
## }
##  Sample Code
## {
"name": "<technical name>",
"authType": "OAuth2",
"username":"<user name>",
## "password":"<password>",
"oauth2ClientEndpoint": "<client endpont to use to request an access token>",
"oauth2GrantType": "password",
"accountName": "<storage account name>"
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
## 3/25/26, 8:01 AM
21This is custom documentation. For more information, please visit SAP Help Portal.

Users with the DW Integrator role can create Microsoft Azure SQL Database connections and set any connections properties (see
Microsoft Azure SQL Database Connections) using connection type specific syntax. To obtain detailed information about the
connection syntax, you can read an appropriate connection from your space and write the output to a file using the --get option
## (see Read Connection Details).
Example syntax:
Microsoft SQL Server (Connection Definition File Format)
Microsoft SQL Server connection properties are set and retrieved in the connection definition file format and stored as a .json
file. A connection definition file must not exceed 25MB.
Users with the DW Integrator role can create Microsoft SQL Server connections and set any connections properties (see Microsoft
SQL Server Connections) using connection type specific syntax. To obtain detailed information about the connection syntax, you
can read an appropriate connection from your space and write the output to a file using the --get option (see Read Connection
## Details).
Example syntax with parameters for enabling remote tables by selecting a Data Provisioning Agent (including advanced
properties):
##  Sample Code
## {
"name": "<technical name>",
"serverName": "<host name of the Azure server>",
## "port": "1433",
## "version": "12.0",
"databaseName": "<database name>",
"username":"<user name>",
## "password":"<password>"
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"name": "<technical name>",
## "description": "<description>",
"serverName": "<Microsoft SQL Server name>",
"port": "<Microsoft SQL Server port number>",
"databaseName": "<Microsoft SQL Server database name>",
"username": "<user name>",
## "password": "<password>",
"useSSL": "false",
"version":"Microsoft SQL Server 2022",
"remoteTables": {
"dataProvisioningAgent": "<Data Provisioning Agent name>",
"connectionPoolSize": 10,
## 3/25/26, 8:01 AM
22This is custom documentation. For more information, please visit SAP Help Portal.

Oracle (Connection Definition File Format)
Oracle connection properties are set and retrieved in the connection definition file format and stored as a .json file. A connection
definition file must not exceed 25MB.
Users with the DW Integrator role can create Oracle connections and set any connections properties (see Oracle Connections)
using connection type specific syntax. To obtain detailed information about the connection syntax, you can read an appropriate
connection from your space and write the output to a file using the --get option (see Read Connection Details).
Example syntax with parameters for enabling remote tables by selecting a Data Provisioning Agent (including advanced
properties):
Example syntax with parameters for an on-premise Oracle database supporting data flows by using Cloud Connector and remote
tables by selecting a Data Provisioning Agent (including advanced properties):
"triggersRecordPrimaryKeysOnly": true
## }
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"name": "<technical name>",
"businessName": "<business name>",
## "description": "<description>",
"host": "<host name or IP address on which the remote Oracle database is running>",
"port": "<Oracle database server port number>",
"databaseNameOrSID": "<Oracle database name>",
"serviceName": "<service name of Oracle database>",
"username": "<user name>",
## "password": "<password>",
"useSSL": "false",
"version":"Oracle 12c",
"remoteTables": {
"dataProvisioningAgent": "<Data Provisioning Agent name>",
"connectionPoolSize": 10,
"triggersRecordPrimaryKeysOnly": true
## }
## }
##  Sample Code
## {
"name": "<technical name>",
## "description": "<description>",
"host": "<host name or IP address on which the remote Oracle database is running>",
## 3/25/26, 8:01 AM
23This is custom documentation. For more information, please visit SAP Help Portal.

SAP ABAP (Connection Definition File Format)
SAP ABAP connection properties are set and retrieved in the connection definition file format and stored as a .json file. A
connection definition file must not exceed 25MB.
Users with the DW Integrator role can create SAP ABAP connections and set any connections properties (see SAP ABAP
Connections) using connection type specific syntax. To obtain detailed information about the connection syntax, you can read an
appropriate connection from your space and write the output to a file using the --get option (see Read Connection Details).
Example syntax with parameters for an on-premise system using load balancing, supporting data flows by using Cloud Connector
and remote tables by selecting a Data Provisioning Agent (including advanced properties):
"port": "<Oracle database server port number>",
"databaseNameOrSID": "<Oracle database name>",
"serviceName": "<service name of Oracle database>",
"username": "<user name>",
## "password": "<password>",
"useSSL": "false",
"version":"Oracle 12c",
"remoteTables": {
"dataProvisioningAgent": "<Data Provisioning Agent name>",
"connectionPoolSize": 10,
"triggersRecordPrimaryKeysOnly": true
## },
"cloudConnector": {
"useCloudConnector": "true",
"cloudConnectorLocation": "",
"virtualDestination": "manual",
"virtualHost":"<virtual host in Cloud Connector>",
"virtualPort":"<virtual port in Cloud Connector>"
## }
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"protocol": "RFC",
"sapLogonConnectionType": "messageServer",
"messageServer": "<message server used for load balancing>",
"messageServerPort": "<numerical port>",
"messageServerGroup": "PUBLIC",
"systemId": "<system id>",
"client": "<client number>",
"cloudConnector": {
"useCloudConnector": "true",
"cloudConnectorLocation": "",
"virtualDestination": "manual",
## 3/25/26, 8:01 AM
24This is custom documentation. For more information, please visit SAP Help Portal.

SAP BW (Connection Definition File Format)
SAP BW connection properties are set and retrieved in the connection definition file format and stored as a .json file. A
connection definition file must not exceed 25MB.
Users with the DW Integrator role can create SAP BW connections and set any connections properties (see SAP BW Connections)
using connection type specific syntax. To obtain detailed information about the connection syntax, you can read an appropriate
connection from your space and write the output to a file using the --get option (see Read Connection Details).
Example syntax with parameters for load balancing and supporting data flows by using Cloud Connector and remote tables by
selecting a Data Provisioning Agent:
"virtualHost":"<virtual host in Cloud Connector>",
"virtualPort":"<virtual numerical port in Cloud Connector>"
## },
"username": "<user name>",
## "password": "<password>",
"authType": "Basic",
"remoteTables": {
"dataProvisioningOption": "dpAgent",
"dataProvisioningAgent": "<Data Provisioning Agent name>",
"rfcSerialization": "rowBased"
## },
"name": "<technical name>"
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"name": "<technical name>",
"businessName": "<business name>",
## "description": "<description>",
"authType": "Basic",
"messageServer": "<message server used for load balancing>",
"sapLogonConnectionType": "messageServer",
"messageServerPort": "<numerical port>",
"messageServerGroup": "PUBLIC",
"systemId": "<system id>",
"client": "<client number>",
"cloudConnector": {
"useCloudConnector": "true",
"cloudConnectorLocation": "",
"virtualDestination": "manual",
"virtualHost": "<virtual host in Cloud Connector>",
"virtualPort": "<virtual numerical port in Cloud Connector>"
## },
"username":"<user name>",
## "password":"<password>",
"remoteTables": {
"dataProvisioningAgent": "<Data Provisioning Agent name>"
## }
## }
## 3/25/26, 8:01 AM
25This is custom documentation. For more information, please visit SAP Help Portal.

SAP BW⁄ 4HANA Model Transfer (Connection Definition File
## Format)
SAP BW⁄ 4HANA Model Transfer connection properties are set and retrieved in the connection definition file format and stored as a
.json file. A connection definition file must not exceed 25MB.
Users with the DW Integrator role can create SAP BW⁄ 4HANA Model Transfer connections and set any connections properties
(see SAP BW⁄ 4HANA Model Transfer Connections) using connection type specific syntax. To obtain detailed information about the
connection syntax, you can read an appropriate connection from your space and write the output to a file using the --get option
## (see Read Connection Details).
Example syntax:
SAP ECC (Connection Definition File Format)
SAP ECC connection properties are set and retrieved in the connection definition file format and stored as a .json file. A
connection definition file must not exceed 25MB.
Users with the DW Integrator role can create SAP ECC connections and set any connections properties (see SAP ECC
Connections) using connection type specific syntax. To obtain detailed information about the connection syntax, you can read an
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"name": "<technical name>",
"authType": "Basic",
"tunnelName": "<technical name of the live data connection of type tunnel>",
"schema": "<schema name>",
"host": "<host name>",
"port": "<port name>",
"remoteTables": {
"dataProvisioningAgent": "<Data Provisioning Agent name>"
## },
## "security": {
"useSSL": "true",
"validateCertificate": "true"
## },
"username": "<user name>",
## "password": "<password>"
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
## 3/25/26, 8:01 AM
26This is custom documentation. For more information, please visit SAP Help Portal.

appropriate connection from your space and write the output to a file using the --get option (see Read Connection Details).
Example syntax with parameters for remote table support by selecting a Data Provisioning Agent:
Example syntax with parameters for using load balancing, supporting data flows by using Cloud Connector and remote tables by
selecting a Data Provisioning Agent:
##  Sample Code
## {
"name": "<technical name>",
## "description": "<description>",
"authType": "Basic",
"applicationServer": "<application server>",
"sapLogonConnectionType": "applicationServer",
"systemNumber": "<system instance number>",
"client": "<client number>",
"username":"<user name>",
## "password":"<password>",
"remoteTables": {
"dataProvisioningAgent": "<Data Provisioning Agent name>"
## }
## }
##  Sample Code
## {
"name": "<technical name>",
"businessName": "<business name>",
## "description": "<description>",
"authType": "Basic",
"messageServer": "<message server used for load balancing>",
"sapLogonConnectionType": "messageServer",
"messageServerPort": "<numerical port>",
"messageServerGroup": "PUBLIC",
"systemId": "<system id>",
"client": "<client number>",
"cloudConnector": {
"useCloudConnector": "true",
"cloudConnectorLocation": "",
"virtualDestination": "manual",
"virtualHost": "<virtual host in Cloud Connector>",
"virtualPort": "<virtual numerical port in Cloud Connector>"
## },
"username":"<user name>",
## "password":"<password>",
"remoteTables": {
"dataProvisioningAgent": "<Data Provisioning Agent name>"
## }
## }
##  Note
## 3/25/26, 8:01 AM
27This is custom documentation. For more information, please visit SAP Help Portal.

SAP HANA (Connection Definition File Format)
SAP HANA connection properties are set and retrieved in the connection definition file format and stored as a .json file. A
connection definition file must not exceed 25MB.
Users with the DW Integrator role can create SAP HANA connections and set any connections properties (see SAP HANA
Connections) using connection type specific syntax. To obtain detailed information about the connection syntax, you can read an
appropriate connection from your space and write the output to a file using the --get option (see Read Connection Details).
Example syntax with parameters for SAP HANA Cloud using basic authentication and data access Remote Only:
Example syntax with parameters for SAP HANA on-premise using basic authentication, encrypted communication, supporting
remote tables by selecting a Data Provisioning Agent (including advanced properties), and supporting data and replication flows
by using Cloud Connector:
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"name": "<technical name>",
## "description": "<description>",
"host":"<fully qualified host name or IP address on which the remote SAP HANA server is
## "port":"443",
"authType": "Basic",
## "category": "cloud",
"username": "<user name>",
## "password":"<password>",
"remoteTables": {
"dataAccess": "federationOnly"
## }
## }
##  Sample Code
## {
"name": "<technical name>",
## "description": "<description>",
"host":"<fully qualified host name or IP address on which the remote SAP HANA server is
"port":"<TCP SQL port number of the remote SAP HANA server>",
"authType": "Basic",
"username": "<user name>",
## "password": "<password>",
## "category": "onpremise",
"sslEncryption": {
## "enable": "true",
## "validate": "false"
## },
"remoteTables": {
"dataProvisioningOption": "dpAgent",
## 3/25/26, 8:01 AM
28This is custom documentation. For more information, please visit SAP Help Portal.

SAP HANA Cloud, Data Lake Files (Connection Definition File
## Format)
SAP HANA Cloud, Data Lake Files connection properties are set and retrieved in the connection definition file format and stored as
a .json file. A connection definition file must not exceed 25MB.
Users with the DW Integrator role can create SAP HANA Cloud, Data Lake Files connections and set any connections properties
(see SAP HANA Cloud, Data Lake Files Connections) using connection type specific syntax. To obtain detailed information about
the connection syntax, you can read an appropriate connection from your space and write the output to a file using the --get
option (see Read Connection Details).
Example syntax:
SAP HANA Cloud, Data Lake Relational Engine (Connection
## Definition File Format)
"dataProvisioningAgent": "<Data Provisioning Agent name>",
## "conn_pool_size": "10",
## "record_pk_only": "true"
## },
"cloudConnector": {
"useCloudConnector": "true",
"cloudConnectorLocation": "empty",
"virtualDestination": "auto"
## }
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"name": "<technical name>",
"dataAccessLevel": "fileSystem",
"host": "<host name>",
"rootPath": "",
"authType": "KeyStore",
"keyStoreFile": "<Base64-encoded value of the client keystore file>",
"keyStorePassword": "<client keystore password>"
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
## 3/25/26, 8:01 AM
29This is custom documentation. For more information, please visit SAP Help Portal.

SAP HANA Cloud, Data Lake Relational Engine connection properties are set and retrieved in the connection definition file format
and stored as a .json file. A connection definition file must not exceed 25MB.
Users with the DW Integrator role can create SAP HANA Cloud, Data Lake Relational Engine connections and set any connections
properties (see SAP HANA Cloud, Data Lake Relational Engine Connections) using connection type specific syntax. To obtain
detailed information about the connection syntax, you can read an appropriate connection from your space and write the output
to a file using the --get option (see Read Connection Details).
Example syntax:
SAP SuccessFactors (Connection Definition File Format)
SAP SuccessFactors connection properties are set and retrieved in the connection definition file format and stored as a .json file.
A connection definition file must not exceed 25MB.
Users with the DW Integrator role can create SAP SuccessFactors connections and set any connections properties (see SAP
SuccessFactors Connections) using connection type specific syntax. To obtain detailed information about the connection syntax,
you can read an appropriate connection from your space and write the output to a file using the --get option (see Read
## Connection Details).
Example syntax with parameters for OData V4 and basic authentication:
##  Sample Code
## {
"name": "<technical name>",
"host": "<host name>",
"port": "<port name>",
"username": "<user name>",
## "password": "<password>",
"authType": "Basic"
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
##  Sample Code
## {
"name": "<technical name>",
"businessName" : "<business name>", //optional
## "description":"<description>",//optional
"authType": "Basic",
"url": "https://<SAP SuccessFactors API Server>/odatav4/<supported SAP SuccessFactors service gr
"version" :"V4",
"username": "<user name>",
## "password":"<password>"
## }
## 3/25/26, 8:01 AM
30This is custom documentation. For more information, please visit SAP Help Portal.

Example syntax with parameters for OData V2 and OAuth2 authentication:
Parameters are set as follows:
ParameterConnection PropertyDescription
nameTechnical Name[required] Enter the technical name of the connection. The technical name can
only contain alphanumeric characters and underscores (_). It cannot start or
end with underscore (_). The name must be unique within the space.
businessNameBusiness Name[optional] Enter a descriptive name to help users identify the object. This name
can be changed at any time.
descriptionDescription[optional] Provide more information to help users understand the object.
packagePackage[optional] Enter an existing package to facilitate transport between tenants (see
## Transporting Content Between Tenants).
Default value: none
authTypeAuthentication Type[required] Enter the authentication type to use to connect to the OData
endpoint.
You can enter:
Basic for basic authentication with user name and password
OAuth2
urlURL[required] Enter the OData service provider URL of the SAP SuccessFactors
service that you want to access.
##  Sample Code
## {
"name":"<technical name>",
"businessName":"<business name>",//optional
## "description":"<description>", //optional
"authType": "OAuth2",
"url": "https://<SAP SuccessFactors API Server>/odata/v2/",
"version": "V2",
"oauth2GrantType":"saml_bearer",
"oauth2TokenEndpoint": "https://oauth2TokenEndpoint.com/oauth/token",
"oauth2CompanyId": "<SAP SuccessFactors company ID>",
"clientId": "<client id>",
"clientSecret":"<SAML assertion>"
## }
##  Note
Once the object is saved, the technical name can no longer be modified.
##  Note
HTTP basic authentication in SAP SuccessFactors will soon be retired. For
more information, see Deprecation of HTTP Basic Authentication in SAP
SuccessFactors What's New Viewer.
## 3/25/26, 8:01 AM
31This is custom documentation. For more information, please visit SAP Help Portal.

ParameterConnection PropertyDescription
The syntax for the URL is:
For V2: <SAP SuccessFactors API Server>/odata/v2
(providing a supported SAP SuccessFactors service group /<service
group> is optional)
For V4: <SAP SuccessFactors API
Server>/odatav4/<supported SAP SuccessFactors
service group>
versionVersion[required] Enter the OData version used to implement the SAP SuccessFactors
OData service (V2 or V4).
oauth2GrantTypeOAuth Grant Type[required] Enter SAML Bearer as the grant type used to retrieve an access
token.
oauth2TokenEndpointOAuth Token Endpoint[required] Enter the API endpoint to use to request an access token: <SAP
SuccessFactors API Server>/oauth/token.
OAuth Scope[optional] Enter the OAuth scope, if applicable.
oauth2CompanyIdOAuth Company ID[required] Enter the SAP SuccessFactors company ID (identifying the SAP
SuccessFactors system on the SAP SuccessFactors API server) to use to
request an access token.
clientIdClient ID[required] Enter the API key received when registering SAP Datasphere as
OAuth2 client application in SAP SuccessFactors.
clientSecretSAML Assertion[required] Enter a valid SAML assertion that has been generated for
authentication.
SAP S/4HANA Cloud (Connection Definition File Format)
SAP S/4HANA Cloud connection properties are set and retrieved in the connection definition file format and stored as a .json
file. A connection definition file must not exceed 25MB.
Users with the DW Integrator role can create SAP S/4HANA Cloud connections and set any connections properties (see SAP
S/4HANA Cloud Connections) using connection type specific syntax. To obtain detailed information about the connection syntax,
you can read an appropriate connection from your space and write the output to a file using the --get option (see Read
## Connection Details).
Example syntax with parameters for basic authentication and remote table support using a Data Provisioning Agent for federation
and replication:
##  Note
If the SAML assertion expires, the connection gets invalid until you update
the connection with a new valid SAML assertion.
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
## 3/25/26, 8:01 AM
32This is custom documentation. For more information, please visit SAP Help Portal.

Example syntax with parameters for authentication with X.509 client certificate or certificate chain and remote table support
using a Data Provisioning Agent for federation and replication:
SAP S/4HANA On-Premise (Connection Definition File Format)
SAP S/4HANA On-Premise connection properties are set and retrieved in the connection definition file format and stored as a
.json file. A connection definition file must not exceed 25MB.
Users with the DW Integrator role can create SAP S/4HANA On-Premise connections and set any connections properties (see SAP
S/4HANA On-Premise Connections) using connection type specific syntax. To obtain detailed information about the connection
syntax, you can read an appropriate connection from your space and write the output to a file using the --get option (see Read
## Connection Details).
Example syntax with parameters supporting using the ABAP SQL service for remote tables:
##  Sample Code
## {
"applicationServer": "myXXXXX-api.s4hana.ondemand.com",
## "port": "443",
"username": "<user name>",
## "password": "<password>",
"authType": "Basic",
"remoteTables": {
"dataProvisioningOption": "dpAgent",
"dataProvisioningAgent": "<Data Provisioning Agent name>"
## },
"name": "<technical name>",
"client": "<client number>"
## }
##  Sample Code
## {
"applicationServer": "myXXXXX-api.s4hana.cloud.sap",
## "port": "443",
"authType": "ClientCertificate",
"x509ClientCertificate": "<certificate or certificate chain>",
"x509ClientPrivateKey": "-----BEGIN PRIVATE KEY-----...-----END PRIVATE KEY-----",
"remoteTables": {
"dataProvisioningOption": "dpAgent",
"dataProvisioningAgent": "<Data Provisioning Agent name>"
## },
"name": "<technical name>",
"client": "<client number>"
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
## 3/25/26, 8:01 AM
33This is custom documentation. For more information, please visit SAP Help Portal.

Example syntax with parameters for using load balancing, supporting flows and model import by using Cloud Connector and
remote tables and model import by selecting a Data Provisioning Agent (including advanced properties) :
##  Sample Code
## {
"sapLogonConnectionType": "applicationServer",
"applicationServer": "<application server>",
"systemNumber": "<system instance number>",
"systemId": "<system id>",
"client": "<client number>",
"cloudConnector": {
"useCloudConnector": "true",
"cloudConnectorLocation": "",
"virtualDestination": "manual",
"virtualHost":"<virtual host in Cloud Connector>",
"virtualPort":"<virtual port defined in the Cloud Connector system mapping for the HTTP/H
## },
"username": "<user name>",
## "password": "<password>",
"authType": "Basic",
"remoteTables": {
"dataProvisioningOption": "direct"
## },
"name": "<technical name>"
## }
##  Sample Code
## {
"sapLogonConnectionType": "messageServer",
"messageServer": "<message server used for load balancing>",
"messageServerPort": "<numerical port>",
"messageServerGroup": "PUBLIC",
"systemId": "<system id>",
"client": "<client number>",
"cloudConnector": {
"useCloudConnector": "true",
"cloudConnectorLocation": "",
"virtualDestination": "manual",
"virtualHost":"<virtual host in Cloud Connector>",
"virtualPort":"<virtual numerical port in Cloud Connector>"
## },
"username": "<user name>",
## "password": "<password>",
"authType": "Basic",
"remoteTables": {
"dataProvisioningOption": "dpAgent",
"dataProvisioningAgent": "<Data Provisioning Agent name>",
"rfcSerialization": "rowBased"
## },
## 3/25/26, 8:01 AM
34This is custom documentation. For more information, please visit SAP Help Portal.

"name": "<technical name>"
## }
##  Note
If a parameter isn't set, it will receive the default value (when creating or editing the connection). Credentials have always to be
specified.
## 3/25/26, 8:01 AM
35This is custom documentation. For more information, please visit SAP Help Portal.