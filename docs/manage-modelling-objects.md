## Managing Modeling Objects via the Command Line
You can use the datasphere command line interface to list, read, create, update, and delete modeling objects.
This topic contains the following sections:
## Prerequisites
List Objects in a Space
## Read Objects
## Create Objects
## Update Objects
## Delete Objects
## Object Dependencies
## Object Definition Syntax
## Modifying Sharing
## Modifying Metadata Translations
## Modifying Generated Objects
## Prerequisites
To work with modeling objects on the command line, you must have a scoped role that grants you access to a space with the
following privileges:
Data Warehouse General (-R------) - To access SAP Datasphere.
Space Files (CRUD----) - To create, read, update, and delete objects in your spaces.
Data Warehouse Data Builder (CRUD--S-) - To create, edit and delete Data Builder objects.
Data Warehouse Data Access Control (CRUD----) - To create, edit and delete these objects.
Data Warehouse Business Builder (CRUD----) - To create, edit and delete Business Builder objects.
Data Warehouse Business Entity (CRUD----) - To create, edit and delete these objects.
Data Warehouse Fact Model (CRUD----) - To create, edit and delete these objects.
Data Warehouse Consumption Model (CRUD----) - To create, edit and delete these objects.
Data Warehouse Authorization Scenario (CRUD----) - To create, edit and delete these objects.
The DW Modeler scoped role template, for example, grants these privileges.For more information, see Privileges and Permissions
and Standard Roles Delivered with SAP Datasphere.
You must, in addition:
Install the datasphere command line interface (see Install or Update the SAP Datasphere Command Line Interface).
## 3/25/26, 8:05 AM
2This is custom documentation. For more information, please visit SAP Help Portal.

Log in to your SAP Datasphere tenant (see Log into the Command Line Interface via an OAuth Client).
To browse the available commands, enter the following and press Return:
The following object types are available:
Object TypeDocumentation
remote-tablesImporting Tables and Views from Sources
local-tablesCreating a Local Table
viewsCreating a Graphical View
Creating an SQL View
intelligent-lookupsCreating an Intelligent Lookup
er-modelsCreating an Entity-Relationship Model
types
contexts
These objects cannot be created manually in SAP Datasphere, but may be imported as necessary
along with remote tables or content packages.
data-flowsCreating a Data Flow
replication-flowsCreating a Replication Flow
transformation-flowsCreating a Transformation Flow
task-chainsCreating a Task Chain
analytic-modelsCreating an Analytic Model
business-entitiesCreating a Business Entity
fact-modelsCreating a Fact Model
consumption-modelsCreating a Consumption Model
data-access-controlsSecuring Data with Data Access Controls
List Objects in a Space
You can list all the objects of a particular type in a space and optionally write the output to a file.
Enter the following command and press Return:
datasphere objects <object-type>
##  Note
Both types of views are accessible via the views command.
##  Note
You cannot manage connections, folders, or packages, and you cannot assign modeling objects to folders or packages with the
create and update commands.
## 3/25/26, 8:05 AM
3This is custom documentation. For more information, please visit SAP Help Portal.

Complete the parameters as follows:
ParameterDescription
## --space
## <id>
Enter the Space ID of the space.
## --
technical-
names
## <name>
## [,...]
[optional] Specify the objects to include in your list by technical name, separated by commas.
## --output
## <file>.json
[optional] Enter a path to a .json file to write the output to.
If you do not include this option, the output will be printed to the command line.
## --select "
## <property>
## [,...]"
[optional] Specify the properties to include in your list, separated by commas, from among the following:
technicalName
businessName
type
semanticUsage
status
createdOn
changedOn
deployedOn
createdBy
changedBy
defaultFileName - The .json filename is calculated by combining the technicalName and the type and h
maximum length of 250 characters.
Default: technicalName
## --filter "
## <property
operator
value>[
and|or
## ...]"
[optional] Specify a filter condition using the standard OData filter syntax. You can use the following comparison operator
eq - Equal to
ne - Not equal to
gt - Greater than
lt - Less than
ge - Greater than or equal to
datasphere objects <object-type> list
## --space <id>
## [--technical-names <name>[,...]]
## [--output <file>.json]
## [--select "<property[,...]>"]
[--filter "<property operator value>[ and|or ...]"]
## [--top <n>]
## [--skip <n>]
## 3/25/26, 8:05 AM
4This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
le - Less than or equal to
Dates must be entered in the format 'YYYY-MM-DD'.
You can combine filter conditions using the and and or keywords and control priority by grouping conditions with parenth
For example, to list only objects that were deployed after 31 December 2022, and have a semantic usage of Fact or
Dimension, enter
--top <n>[optional] List only the first <n> objects, up to a maximum of 200.
## Default: 25
--skip <n>[optional] Skip the first <n> objects.
For example, to list all the views in space MySpace showing their technical and business names as well as their semantic usage
and status and write them to a file, enter:
You can filter lists on the following properties:
PropertyDescription
technicalName
businessName
Enter an object name. You must use single or double quotes if the name contains spaces.
For example, to list only the objects with technical name Table_1 and Table_2, enter:
typeEnter a valid object type:
LocalTable
RemoteTable
## View
IntelligentLookup
ReplicationFlow
TransformationFlow
DataFlow
TaskChain
ERModel
AnalyticModel
DataAccessControl
BusinessEntity
FactModel
--filter "deployedOn gt '2022-12-31' and (semanticUsage eq Fact or semanticUsage eq Dimensio
datasphere objects views list --space MySpace --select "technicalName,businessName,semanticUsage,st
--filter "technicalName eq Table_1 or technicalName eq Table_2"
## 3/25/26, 8:05 AM
5This is custom documentation. For more information, please visit SAP Help Portal.

PropertyDescription
ConsumptionModel
## Folder
For example, to list only views, enter:
semanticUsageEnter a valid semantic usage:
## Fact
RelationalDataset
## Dimension
## Hierarchy
HierarchyWithDirectory
## Text
AnalyticalDataset
For example, to list only objects with a semantic usage of Dimension, enter:
statusEnter a valid status:
NotDeployed
## Deployed
ChangesToDeploy
DesignTimeError
DesignTimeError
PendingDeployment
For example, to list only objects with a status of Deployed, enter:
createdOn
changedOn
deployedOn
Enter a date in the format 'YYYY-MM-DD'.
For example, to list only objects deployed after 31 December 2022, enter:
createdBy
changedBy
Enter a valid username.
For example, to list only objects last changed by Lisa, enter:
--filter "type eq View"
--filter "semanticUsage eq Dimension"
--filter "status eq Deployed"
--filter "deployedOn gt '2022-12-31'"
--filter "changedBy eq Lisa"
## 3/25/26, 8:05 AM
6This is custom documentation. For more information, please visit SAP Help Portal.

## Read Objects
You can read the CSN/JSON definition of an object and optionally write it to a file.
Enter the following command and press Return:
Complete the parameters as follows:
ParameterDescription
--space <id>Enter the Space ID of the space.
--technical-name <name>Enter the Technical Name of the object.
--output <file>.json[optional] Enter a path to a .json file to write the output to.
Enter the option without any value (--output) to write the output to a file with the
defaultFileName for the object.
If you do not include this option, the output will be printed to the command line.
--accept <format>[optional] Specify the format to return the object definition in. You can choose between:
application/vnd.sap.datasphere.object.content+json - [default] Most
complete definition of the object, which may include undeployed design-time changes and
unresolved associations (following import of the object).
application/vnd.sap.datasphere.object.content.design-time+json -
Current design-time version of the object, which may include undeployed changes, but
excludes any unresolved associations.
application/vnd.sap.datasphere.object.content.run-time+json - Current
run-time version of the object, which excludes any undeployed design-time changes.
For example, to read the definition of the remote table MyTable in space MySpace and write it to the default file name, enter:
datasphere objects <object-type> read
## --space <id>
## --technical-name <name>
## [--output <file>.json]
## [--accept <format>]
datasphere objects remote-tables read --space MySpace --technical-name MyTable --output
##  Note
For local tables with delta capture enabled, you must use the --accept option when reading the object, in order to obtain all
the delta capture objects in the output file:
The file created can then be written back into a space in the normal way:
datasphere objects local-tables read
--space MySpace
--technical-name MyDeltaTable
--accept application/vnd.sap.datasphere.object.content.design-time+json
--output MyDeltaTable.json
## 3/25/26, 8:05 AM
7This is custom documentation. For more information, please visit SAP Help Portal.

## Create Objects
You can create an object by providing a definition in a JSON file or an input string.
Enter the following command and press Return:
Complete the parameters as follows:
ParameterDescription
--space <id>Enter the Space ID of the space.
## --technical-name
## <name>
Enter the Technical Name of the object.
## --file-path
## <name>
[optional] Enter a path to a file with a .json extension containing your object definition.
## --input
## '<stringified-
json>'
[optional] Provide your definition in stringified json format instead of via the --file-path option.
For example, to create a simple table, T1 in MySpace, you could enter:
## --custom-
validation-
[optional] Provide a comma-separated list of custom validation options:
datasphere objects local-tables create
--space MySpace2
--technical-name MyDeltaTable
--file-path MyDeltaTable.json
##  Note
For information about considerations when creating or updating objects, see Object Dependencies and Object Definition
## Syntax.
datasphere objects <object-type> create
## --space <id>
## --technical-name <name>
## --file-path <name>.json|--input '<stringified-json>'
## [--custom-validation-options <option[,option]>]    [--save-anyway]
## [--no-deploy]
##  Note
We recommend that you:
Strip unnecessary spaces, tabs, newline, and return characters (\t, \n, and \r).
Use double-quotes consistently to surround names and values within the JSON code.
Surround the whole string in single-quotes.
Be aware of the escape characters available in your shell environment and when it is necessary to use th
datasphere objects local-tables create --space MySpace --technical-name T1 --input '{
## 3/25/26, 8:05 AM
8This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
options
## <option[,option]>
allowRevertReleaseState:true - Allows users with the Spaces.Update privilege (included in the D
--save-anyway[optional] Save the object, even if there are validation warnings.
--no-deploy[optional] Do not deploy the object after saving.
For example, to create a new local table in space MySpace, enter:
## Update Objects
You can update an object by providing a new definition in a JSON file or an input string.
Enter the following command and press Return:
Complete the parameters as follows:
ParameterDescription
--space <id>Enter the Space ID of the space.
## --technical-name
## <name>
Enter the Technical Name of the object.
## --file-path
## <name>
[optional] Enter a path to a file with a .json extension containing your object definition.
## --input
## '<stringified-
json>'
[optional] Provide your definition in stringified json format instead of via the --file-path option.
datasphere objects local-tables create --space MySpace --technical-name MyTable --file-path MyTable
##  Note
For information about considerations when creating or updating objects, see Object Dependencies and Object Definition
## Syntax.
datasphere objects <object-type> update
## --space <id>
## --technical-name <name>
## --file-path <name>.json|--input '<stringified-json>'
## [--custom-validation-options <option[,option]>]
## [--save-anyway]
## [--no-deploy]
##  Note
We recommend that you:
Strip unnecessary spaces, tabs, newline, and return characters (\t, \n, and \r).
Use double-quotes consistently to surround names and values within the JSON code.
Surround the whole string in single-quotes.
## 3/25/26, 8:05 AM
9This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
For example, to create a simple table, T1 in MySpace, you could enter:
## --custom-
validation-
options
## <option[,option]>
[optional] Provide a comma-separated list of custom validation options:
allowRevertReleaseState:true - Allows users with the Spaces.Update privilege (included in the D
--save-anyway[optional] Save the object, even if there are validation warnings.
--no-deploy[optional] Do not deploy the object after saving.
For example, to update the MyTable local table, enter:
## Delete Objects
You can delete an object.
Enter the following command and press Return:
Complete the parameters as follows:
ParameterDescription
--space <id>Enter the Space ID of the space.
--technical-name <name>Enter the Technical Name of the object.
--delete-anyway[optional] Delete the object, even if other objects depend on it.
--force[optional] Suppress the Confirm Deletion dialog and delete the object without confirmation.
For example, to delete the local table MyTable in space MySpace, and suppress the Confirm Deletion dialog, enter:
## Object Dependencies
Be aware of the escape characters available in your shell environment and when it is necessary to use th
datasphere objects local-tables create --space MySpace --technical-name T1 --input '{
datasphere objects local-tables update --space MySpace --technical-name MyTable --file-path MyTable
datasphere objects <object-type> delete
## --space <id>
## --technical-name <name>
## [--delete-anyway]
## [--force]
datasphere objects local-tables delete --space MySpace --technical-name MyTable --force
## 3/25/26, 8:05 AM
10This is custom documentation. For more information, please visit SAP Help Portal.

When creating (see Create Objects) or updating (Update Objects) objects, any sources or other objects that your object depends
on must already be present in the space, or your action will fail.
For example, if View_A has two tables (Table_B and Table_C) and another view (View_D) as its sources, then these three
objects must all be present in the space before you can create View_A.
The dependencies between object types are as follows:
Object TypeDependencies
## Remote Tables
## See Import Remote
## Tables.
A remote table depends on its connection.
## Local Tables
See Creating a Local
## Table.
A local table without delta capture does not have dependencies on any other objects. For local tables with
delta capture enabled, you must use the --accept option when reading the object, in order to obtain all the
delta capture objects in the output file:
The file created can then be written back into a space in the normal way:
## Flows
See Creating a Data
Flow, Creating a
Replication Flow, and
Creating a
## Transformation Flow.
A data flow, replication flow, or transformation flow depends on all its sources and its target tables.
## Views
See Creating a Graphical
View and Creating an
SQL View.
A view depends on all its sources and any used data access controls.
## Intelligent Lookups
See Creating an
## Intelligent Lookup.
An intelligent lookup depends on its input and lookup entities.
Analytic ModelsAn analytic model depends on its fact and dimension sources.
##  Note
When you export a view (or other object), via CSN export (see Importing and Exporting Objects in CSN/JSON Files), the
exported CSN file contains the view and all its dependencies. CSN files generated in this way cannot be used directly with the
command line. You must provide one CSN file for each object (excluding any dependencies) and create the sources of the view
before creating the view itself.
datasphere objects local-tables read
--space MySpace
--technical-name MyDeltaTable
--accept application/vnd.sap.datasphere.object.content.design-time+json
--output MyDeltaTable.json
datasphere objects local-tables create
--space MySpace2
--technical-name MyDeltaTable
--file-path MyDeltaTable.json
## 3/25/26, 8:05 AM
11This is custom documentation. For more information, please visit SAP Help Portal.

Object TypeDependencies
See Creating an Analytic
## Model.
E/R Models
See Creating an Entity-
## Relationship Model.
An E/R model depends on the objects that it visualizes.
## Data Access Controls
See Securing Data with
## Data Access Controls.
The definition of a data access control contains the definition of its permissions entity. When you export a
data access control, the permissions entity is exported too.
## Task Chains
See Creating a Task
## Chain.
A task chain depends on the objects that it automates.
## Business Entities /
## Business Entity Versions
See Creating a Business
## Entity.
A business entity depends on its source data entity and any authorization scenarios.
## Fact Models
See Creating a Fact
## Model.
A fact model depends on all its source fact models and business entities.
## Consumption Models
See Creating a
## Consumption Model.
A consumption model depends on all its source fact models and business entities.
## Authorization Scenarios
See Creating an
## Authorization Scenario.
An authorization scenario depends on its data access control.
## Object Definition Syntax
You can obtain detailed information about object syntax by reading an appropriate object from your space (see Read Objects). The
principle sections are:
SectionDescription
definitionsContains the structure and core metadata of the object.
editorSettingsContains information about the editor associated with the object including, in the case of graphical objects, a
serialization of the diagram.
sharing[tables and views] Contains a list of the spaces to which the object is shared (see Modifying Sharing).
##  Note
You cannot manage connections, folders, or packages, and you cannot assign modeling objects to folders or packages with the
create and update commands.
## 3/25/26, 8:05 AM
12This is custom documentation. For more information, please visit SAP Help Portal.

SectionDescription
i18nContains translations of metadata grouped by language (see Modifying Metadata Translations).
## Modifying Sharing
Local tables, remote tables, and views can be shared from their space to other spaces, in which they can be used as sources for
flows and views (see Sharing Entities and Task Chains to Other Spaces).
The sharing section lists the spaces to which the entity is shared. You can modify this section to add or remove spaces to which
the table or viewed is shared.
In this example, the object, a local table, is shared to two spaces, SALES_EU and SALES_US:
## Modifying Metadata Translations
Business names in your exposed objects can be translated to support display languages in SAP Analytics Cloud (see Translating
Metadata for SAP Analytics Cloud).
The i18n section contains translations of the model or entity business name, and the business names of its measures and
attributes, grouped by language. You can modify this section to edit translations, or add or remove languages and their
translations.
In this example, the local table's business name, and the business name of its two attributes are provided in English and French:
## Modifying Generated Objects
Certain objects can be generated in SAP Datasphere. These objects can be modified in only limited ways:
## "sharing": {
"LocalTable":[
"targetSpaces": [
## "SALES_EU",
## "SALES_US"
## ]
## ]
## }
## "i18n": {
## "en":[
"LocalTable@ENDUSERTEXT.LABEL": "Departments",
"LocalTable#ID@ENDUSERTEXT.LABEL": "Department ID",
"LocalTable#ID@ENDUSERTEXT.LABEL": "Department Name"
## ],
## "fr":[
"LocalTable@ENDUSERTEXT.LABEL": "Départements",
"LocalTable#ID@ENDUSERTEXT.LABEL": "Numéro de département",
"LocalTable#ID@ENDUSERTEXT.LABEL": "Nom du département"
## ]
## }
## 3/25/26, 8:05 AM
13This is custom documentation. For more information, please visit SAP Help Portal.

Time Dimensions - You can only modify business names and values in the timesettings section. See Create Time Data
and Dimensions.
Currency Conversion Objects - Only modifications to the business names of these objects are supported. See Enabling
Currency Conversion with TCUR* Tables and Views.
## 3/25/26, 8:05 AM
14This is custom documentation. For more information, please visit SAP Help Portal.