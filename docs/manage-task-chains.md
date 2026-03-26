## You can use the datasphere command line interface to run and manage certain tasks.
This topic contains the following sections:
## Prerequisites
## Run Task Chains
## Run Replication Flows
## Obtain Task Logs
Manage Consent for Scheduled Tasks
## Prerequisites
To work with tasks and task chains on the command line, you must have a scoped role that grants you access to a space with the
following privileges:
Data Warehouse General (-R------) - To access SAP Datasphere.
Space Files (-R------) - To read objects in your spaces.
Data Warehouse Data Integration (-RU-----) - To run tasks and task chains.
The DW Integrator scoped role template, for example, grants these privileges.For more information, see Privileges and
Permissions and Standard Roles Delivered with SAP Datasphere.
You must, in addition:
Install the datasphere command line interface (see Install or Update the SAP Datasphere Command Line Interface).
Log in to your SAP Datasphere tenant (see Log into the Command Line Interface via an OAuth Client).
To browse the available commands, enter the following and press Return:
For general information about working with tasks in SAP Datasphere, see Managing and Monitoring Data Integration.
## Run Task Chains
You can run a task chain, including providing values for input parameters and return the task ID.
Enter the following command and press Return:
datasphere tasks
datasphere tasks chains run
## --space <id>
## --object <technical_name>
## [--input-parameters '<stringified-json>']
## 3/25/26, 8:05 AM
2This is custom documentation. For more information, please visit SAP Help Portal.

Complete the parameters as follows:
ParameterDescription
--space <id>Enter the Space ID of the space.
## --object
## <technical_name>
Specify the technical name of the task chain to run.
## --input-parameters
## '<stringified-json>'
[optional] Enter the names and values of input parameters in stringified json format. For example:
For example to run the task chain LoadChain in space MySpace, while setting the parameters YEARand DEPT to 2026 and
Salesrespectively, enter:
For more information about running and monitoring task chains, see Monitoring Task Chains.
## Run Replication Flows
You can run, stop, and obtain the status of a replication flow, including restarting individual objects.
To run a replication flow, enter the following command and press Return:
To stop a replication flow, enter the following command and press Return:
To obtain the status of a replication flow or of an individual object, enter the following command and press Return:
To restart an object, enter the following command and press Return:
Complete the parameters as follows:
## '{"CATEGORY":"A","FISCAL_YEAR":"2025"}'
datasphere tasks chains run --space MySpace --object LoadChain --input-parameters '{"YEAR":"2026","
datasphere tasks replication-flows run
## --space <id>
## —-technical-name <technical_name>
datasphere tasks replication-flows stop
## --space <id>
## —-technical-name <technical_name>
datasphere tasks replication-flows status
## --space <id>
## --technical-name <technical_name>
## [--object <id>]
datasphere tasks replication-flows restart-object
## --space <id>
## --technical-name <technical_name>
## --object <id>
## 3/25/26, 8:05 AM
3This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--space <id>Enter the Space ID of the space.
## --technical-name
## <technical_name>
Specify the technical name of the task chain to run.
--object <id>[optional] Enter the ID of the object to obtain its status or restart it.
For example to run the replication flow RepSales in space MySpace, enter:
To obtain the status of object SalesHeader in replication flow RepSales, enter:
For more information about running and monitoring replication flows, see Monitoring Flows.
## Obtain Task Logs
You can obtain log information for a run at various levels of detail.
To get a list of logs for all the runs of an object, enter the following command and press Return:
To get the status or details of a particular run, enter the following command and press Return:
To get the extended details of a particular run, enter the following command and press Return:
Complete the parameters as follows:
ParameterDescription
--space <id>Enter the Space ID of the space.
## --object
## <technical_name>
Enter the technical name of the object.
datasphere tasks replication-flows run --space MySpace --technical-name RepSales
datasphere tasks replication-flows status --space MySpace --technical-name RepSales --object SalesH
datasphere tasks logs list
## --space <id>
## --object <technical_name>
datasphere tasks logs get
## --space <id>
## --log-id <id>
[--info-level status | details]
datasphere tasks logs get-extended
## --space <id>
## --log-id <id>
## [--accept <format>]
## 3/25/26, 8:05 AM
4This is custom documentation. For more information, please visit SAP Help Portal.

ParameterDescription
--log-id <id>Enter the ID of the log for the run.
--info-level status |
details
[optional] Select whether to return:
status - [default] Returns RUNNING, COMPLETED, or FAILED.
details - Returns full status information including, for task chains, detailed logs for
subtasks.
--accept <format>[optional] Select whether to return:
application/vnd.sap.datasphere.task.log.status+json - [default] Return the
status as a string.
application/vnd.sap.datasphere.task.log.status.object+json - Return the
status object if no accept header is specified.
application/vnd.sap.datasphere.task.log.details+json - Returns detailed
logs of including messages and, for task chains, detailed logs for subtasks.
application/vnd.sap.datasphere.task.log.details.extended+json - Return
extended logs including all detailed log info and message details.
For more information about reviewing task logs, see Managing and Monitoring Data Integration.
Manage Consent for Scheduled Tasks
You can give or revoke consent for SAP Datasphere to run scheduled tasks on your behalf and obtain your current consent status.
Enter the following command and press Return:
The commands act as follows:
CommandDescription
giveGives consent for SAP Datasphere to run scheduled tasks on your behalf. In verbose mode, returns one
of the following response codes:
201 (consent created)
400 (consent already given)
revokeRevokes consent. In verbose mode, returns one of the following response codes:
200 (consent revoked)
404 (unable to find and revoke consent)
datasphere tasks consent give|revoke|get
## [--verbose]
## 3/25/26, 8:05 AM
5This is custom documentation. For more information, please visit SAP Help Portal.

CommandDescription
getReturns one of the following:
GIVEN plus data provided and expiry date
## EXPIRED
For more information about task consent, see Scheduling Data Integration Tasks.
## 3/25/26, 8:05 AM
6This is custom documentation. For more information, please visit SAP Help Portal.