export enum TextField {
    ACCOUNT_NAME='accountName',
    POC_EMAIL_ID='POCEmailID',
    POC_FIRST_NAME='POCFirstName',
    POC_LAST_NAME='POCLastName',
    POC_DESIGNATION='POCDesignation',
    POC_PHONE_NUMBER='POCPhoneNumber',

    
    EMAIL_ADDRESS = 'Email Address',
    FIRST_NAME =  'First Name',
    LAST_NAME = 'Last Name',
    EMPLOYEE_ID = 'Employee Id',
    PHONE_NUMBER = 'Phone number',
}

export interface TextFieldData {
    email: string;
    firstName: string;
    lastName: string;
    employeeId: string;
    phoneNumber: string;
}



