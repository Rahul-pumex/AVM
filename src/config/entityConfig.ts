export interface EntityField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'select' | 'textarea' | 'multiselect' | 'datetime' | 'file';
  required?: boolean;
  placeholder?: string;
  options?: { value: string; label: string }[];
  validation?: {
    pattern?: string;
    message?: string;
  };
  conditional?: {
    dependsOn: string;
    showWhen: string[];
  };
  fileConfig?: {
    accept?: string;
    maxSize?: string;
    multiple?: boolean;
    sources?: ('device' | 'dropbox')[];
  };
}

export interface EntityConfig {
  name: string;
  displayName: string;
  route: string;
  fields: EntityField[];
  tableColumns: {
    key: string;
    label: string;
    width?: string;
  }[];
  mockData: any[];
}

export const entityConfigs: Record<string, EntityConfig> = {
  customers: {
    name: 'customers',
    displayName: 'Customer Management',
    route: '/customers',
    fields: [
      {
        name: 'name',
        label: 'Customer Name',
        type: 'text',
        required: true,
        placeholder: 'Enter Customer Name'
      },
      {
        name: 'email',
        label: 'Email ID',
        type: 'email',
        required: true,
        placeholder: 'Enter Email ID'
      },
      {
        name: 'phone',
        label: 'Phone No.',
        type: 'tel',
        required: true,
        placeholder: 'Enter Phone No.'
      },
      {
        name: 'addressLine1',
        label: 'Address Line 1',
        type: 'text',
        required: true,
        placeholder: 'Enter Address Line 1'
      },
      {
        name: 'addressLine2',
        label: 'Address Line 2',
        type: 'text',
        placeholder: 'Enter Address Line 2'
      },
      {
        name: 'zipCode',
        label: 'Zip Code',
        type: 'text',
        required: true,
        placeholder: 'Enter Zip Code'
      },
      {
        name: 'state',
        label: 'State',
        type: 'text',
        required: true,
        placeholder: 'Enter State'
      },
      {
        name: 'country',
        label: 'Country',
        type: 'text',
        required: true,
        placeholder: 'Enter Country'
      },
      {
        name: 'customerCode',
        label: 'Customer Code',
        type: 'text',
        required: true,
        placeholder: 'Enter Customer Code'
      }
    ],
    tableColumns: [
      { key: 'slNo', label: 'Sl. No.', width: 'w-16' },
      { key: 'name', label: 'Name', width: 'w-48' },
      { key: 'email', label: 'Email ID', width: 'w-64' },
      { key: 'phone', label: 'Phone No.', width: 'w-32' },
      { key: 'address', label: 'Address', width: 'w-64' },
      { key: 'state', label: 'State', width: 'w-32' },
      { key: 'actions', label: 'Action', width: 'w-20' }
    ],
    mockData: [
      {
        id: 1,
        name: 'Apple Inc',
        email: 'support@apple.com',
        phone: '8006927753',
        address: '1 Apple Park Way, Cupertino',
        state: 'California',
        status: 'active'
      },
      {
        id: 2,
        name: 'Nike',
        email: 'support@nike.com',
        phone: '4795553501',
        address: '406 S Walton Blvd, Titusville',
        state: 'Illinois',
        status: 'active'
      },
      {
        id: 3,
        name: 'Open AI',
        email: 'openai@avmcustomer.com',
        phone: '8989898987',
        address: 'Open Road, 671 Street, Bentonville, California',
        state: 'Connecticut',
        status: 'active'
      },
      {
        id: 4,
        name: 'Amazon.com Inc',
        email: 'support@amazonusa.com',
        phone: '8882804331',
        address: '410 Terry Ave N, Seattle',
        state: 'Washington',
        status: 'active'
      },
      {
        id: 5,
        name: 'Walmart Inc',
        email: 'contact@walmartusa.com',
        phone: '8009256278',
        address: '702 S.W. 8th Street, Bentonville',
        state: 'Arkansas',
        status: 'active'
      }
    ]
  },
  properties: {
    name: 'properties',
    displayName: 'Property Management',
    route: '/properties',
    fields: [
      {
        name: 'customer',
        label: 'Customer',
        type: 'select',
        required: true,
        placeholder: 'Select customer',
        options: [
          { value: 'apple', label: 'Apple Inc' },
          { value: 'nike', label: 'Nike' },
          { value: 'openai', label: 'Open AI' },
          { value: 'amazon', label: 'Amazon.com Inc' },
          { value: 'walmart', label: 'Walmart Inc' }
        ]
      },
      {
        name: 'name',
        label: 'Property Name',
        type: 'text',
        required: true,
        placeholder: 'Enter Property Name'
      },
      {
        name: 'email',
        label: 'Email ID',
        type: 'email',
        required: true,
        placeholder: 'Enter Email ID'
      },
      {
        name: 'phone',
        label: 'Phone No.',
        type: 'tel',
        required: true,
        placeholder: 'Enter Phone No.'
      },
      {
        name: 'addressLine1',
        label: 'Address Line 1',
        type: 'text',
        required: true,
        placeholder: 'Enter Address Line 1'
      },
      {
        name: 'addressLine2',
        label: 'Address Line 2',
        type: 'text',
        placeholder: 'Enter Address Line 2'
      },
      {
        name: 'zipCode',
        label: 'Zip Code',
        type: 'text',
        required: true,
        placeholder: 'Enter Zip Code'
      },
      {
        name: 'state',
        label: 'State',
        type: 'select',
        required: true,
        placeholder: 'Select state',
        options: [
          { value: 'california', label: 'California' },
          { value: 'illinois', label: 'Illinois' },
          { value: 'connecticut', label: 'Connecticut' },
          { value: 'washington', label: 'Washington' },
          { value: 'arkansas', label: 'Arkansas' }
        ]
      },
      {
        name: 'country',
        label: 'Country',
        type: 'select',
        required: true,
        placeholder: 'Select country',
        options: [
          { value: 'usa', label: 'USA' },
          { value: 'canada', label: 'Canada' },
          { value: 'mexico', label: 'Mexico' }
        ]
      },
      {
        name: 'urgentNotifications',
        label: 'Urgent Priority Notifications Group',
        type: 'textarea',
        placeholder: 'Comma or newline separated emails'
      },
      {
        name: 'standardNotifications',
        label: 'Standard Priority Notifications Group',
        type: 'textarea',
        placeholder: 'Comma or newline separated emails'
      }
    ],
    tableColumns: [
      { key: 'slNo', label: 'Sl. No.', width: 'w-16' },
      { key: 'name', label: 'Name', width: 'w-48' },
      { key: 'email', label: 'Email ID', width: 'w-64' },
      { key: 'phone', label: 'Phone No.', width: 'w-32' },
      { key: 'address', label: 'Address', width: 'w-64' },
      { key: 'actions', label: 'Action', width: 'w-20' }
    ],
    mockData: [
      {
        id: 1,
        name: 'Apple Distribution Center',
        email: 'distribution@apple.com',
        phone: '8006927755',
        address: '4500 Patrick Henry Dr, Santa Clara',
        status: 'active'
      },
      {
        id: 2,
        name: 'Nike Distribution Center',
        email: 'support@nikedistribution.com',
        phone: '8989898987',
        address: '4101 N Hwy 161, Titusville',
        status: 'active'
      },
      {
        id: 3,
        name: 'Open AI Server Farm 1X',
        email: 'serverfarm@openaiavm.com',
        phone: '9878987878',
        address: '406 S Walton Blvd, Bentonville',
        status: 'active'
      },
      {
        id: 4,
        name: 'Amazon Go Store',
        email: 'gostore@amazonusa.com',
        phone: '8882804333',
        address: '113 S Franklin St, Chicago',
        status: 'active'
      },
      {
        id: 5,
        name: 'Amazon Fulfillment Center',
        email: 'fulfillmentcenter@amazonusa.com',
        phone: '8882804332',
        address: '546 Gulf Ave, Staten Island',
        status: 'active'
      },
      {
        id: 6,
        name: 'Walmart Distribution Center',
        email: 'contactcalifornia@walmartusa.com',
        phone: '8009256280',
        address: '4650 E Brundage Ln, Bakersfield',
        status: 'active'
             }
     ]
   },
   users: {
     name: 'users',
     displayName: 'User Management',
     route: '/users',
     fields: [
       {
         name: 'name',
         label: 'Name',
         type: 'text',
         required: true,
         placeholder: 'Enter Full Name'
       },
       {
         name: 'email',
         label: 'Email ID',
         type: 'email',
         required: true,
         placeholder: 'Enter Email ID'
       },
       {
         name: 'phone',
         label: 'Phone No.',
         type: 'tel',
         required: true,
         placeholder: '(XXX) XXX-XXXX'
       },
       {
         name: 'role',
         label: 'Role',
         type: 'select',
         required: true,
         placeholder: 'Select role',
         options: [
           { value: 'staff', label: 'Staff' },
           { value: 'supervisor', label: 'Supervisor' },
           { value: 'customer', label: 'Customer' }
         ]
       },
       {
         name: 'customers',
         label: 'Customers',
         type: 'multiselect',
         placeholder: 'Select customers',
         options: [
           { value: 'apple', label: 'Apple Inc' },
           { value: 'nike', label: 'Nike' },
           { value: 'openai', label: 'Open AI' },
           { value: 'amazon', label: 'Amazon.com Inc' },
           { value: 'walmart', label: 'Walmart Inc' }
         ],
         conditional: {
           dependsOn: 'role',
           showWhen: ['staff', 'customer']
         }
       },
       {
         name: 'properties',
         label: 'Properties',
         type: 'multiselect',
         placeholder: 'Select properties',
         options: [
           { value: 'apple-dist', label: 'Apple Distribution Center' },
           { value: 'nike-dist', label: 'Nike Distribution Center' },
           { value: 'openai-server', label: 'Open AI Server Farm 1X' },
           { value: 'amazon-go', label: 'Amazon Go Store' },
           { value: 'amazon-fulfillment', label: 'Amazon Fulfillment Center' },
           { value: 'walmart-dist', label: 'Walmart Distribution Center' }
         ],
         conditional: {
           dependsOn: 'role',
           showWhen: ['staff', 'customer']
         }
       }
     ],
     tableColumns: [
       { key: 'slNo', label: 'Sl. No.', width: 'w-16' },
       { key: 'name', label: 'Name', width: 'w-48' },
       { key: 'email', label: 'Email ID', width: 'w-64' },
       { key: 'phone', label: 'Phone No.', width: 'w-32' },
       { key: 'role', label: 'Role', width: 'w-32' },
       { key: 'customer', label: 'Customer', width: 'w-48' },
       { key: 'property', label: 'Property', width: 'w-48' },
       { key: 'actions', label: 'Action', width: 'w-20' }
     ],
     mockData: [
       {
         id: 1,
         name: 'Daniel Brooks',
         email: 'daniel.brooks@avm.com',
         phone: '7654321098',
         role: 'Staff',
         customer: 'Nike, Apple Inc',
         property: 'Nike Distribution Center, Apple Dist...',
         status: 'active'
       },
       {
         id: 2,
         name: 'Tim Burton',
         email: 'timburton@avm.com',
         phone: '2234456743',
         role: 'Staff',
         customer: 'Nike',
         property: 'Nike Distribution Center',
         status: 'active'
       },
       {
         id: 3,
         name: 'Ryan Gosling',
         email: 'ryangosling@abilytics.com',
         phone: '2324546756',
         role: 'Staff',
         customer: 'Walmart Inc, Amazon.com Inc, Open...',
         property: 'Walmart Distribution Center, Amazo...',
         status: 'active'
       },
       {
         id: 4,
         name: 'Kate Wahlberg',
         email: 'katewahlberg@abilytics.com',
         phone: '4795553501',
         role: 'Staff',
         customer: 'Walmart Inc, Amazon.com Inc, Open...',
         property: 'Walmart Distribution Center, Amazo...',
         status: 'active'
       },
       {
         id: 5,
         name: 'Sam Altman',
         email: 'salmansam@openaiavm.com',
         phone: '8989898987',
         role: 'Staff',
         customer: 'Walmart Inc, Amazon.com Inc',
         property: 'Walmart Distribution Center, Amazo...',
         status: 'active'
       },
       {
         id: 6,
         name: 'Clint Eastwood',
         email: 'clint.eastwood@abilytics.com',
         phone: '3332426548',
         role: 'Customer',
         customer: 'Walmart Inc',
         property: 'Walmart Supercenter, Walmart Dist...',
         status: 'active'
       }
     ]
   },
   incidents: {
     name: 'incidents',
     displayName: 'Incident Management',
     route: '/incidents',
     fields: [
       {
         name: 'incidentDateTime',
         label: 'Incident Date & Time',
         type: 'datetime',
         required: true,
         placeholder: 'Pick'
       },
       {
         name: 'incidentCategory',
         label: 'Incident Category',
         type: 'select',
         required: true,
         placeholder: 'Select',
         options: [
           { value: 'alcohol-drug', label: 'Alcohol/Drug Use' },
           { value: 'assault', label: 'Assault' },
           { value: 'burglary', label: 'Attempted Burglary' },
           { value: 'community-violation', label: 'Community Rule Violation' },
           { value: 'theft', label: 'Theft' },
           { value: 'trespassing', label: 'Trespassing' },
           { value: 'vandalism', label: 'Vandalism' },
           { value: 'suspicious-activity', label: 'Suspicious Activity' }
         ]
       },
       {
         name: 'customer',
         label: 'Customer',
         type: 'select',
         required: true,
         placeholder: 'Select',
         options: [
           { value: 'apple', label: 'Apple Inc' },
           { value: 'nike', label: 'Nike' },
           { value: 'openai', label: 'Open AI' },
           { value: 'amazon', label: 'Amazon.com Inc' },
           { value: 'walmart', label: 'Walmart Inc' }
         ]
       },
       {
         name: 'property',
         label: 'Property',
         type: 'select',
         required: true,
         placeholder: 'Select',
         options: [
           { value: 'apple-dist', label: 'Apple Distribution Center' },
           { value: 'nike-dist', label: 'Nike Distribution Center' },
           { value: 'openai-server', label: 'Open AI Server Farm 1X' },
           { value: 'amazon-go', label: 'Amazon Go Store' },
           { value: 'amazon-fulfillment', label: 'Amazon Fulfillment Center' },
           { value: 'walmart-dist', label: 'Walmart Distribution Center' }
         ]
       },
       {
         name: 'talkDownUsed',
         label: 'Talk-Down Used',
         type: 'select',
         required: true,
         placeholder: 'Select',
         options: [
           { value: 'yes', label: 'Yes' },
           { value: 'no', label: 'No' }
         ]
       },
       {
         name: 'securityDispatched',
         label: 'Security/Police Dispatched',
         type: 'select',
         required: true,
         placeholder: 'Select',
         options: [
           { value: 'yes', label: 'Yes' },
           { value: 'no', label: 'No' }
         ]
       },
       {
         name: 'outcome',
         label: 'Outcome',
         type: 'select',
         required: true,
         placeholder: 'Select',
         options: [
           { value: 'resolved', label: 'Resolved' },
           { value: 'ongoing', label: 'Ongoing' },
           { value: 'escalated', label: 'Escalated' },
           { value: 'false-alarm', label: 'False Alarm' }
         ]
       },
       {
         name: 'highPriority',
         label: 'Is this a High Priority Incident?',
         type: 'select',
         required: true,
         placeholder: 'Select',
         options: [
           { value: 'yes', label: 'Yes' },
           { value: 'no', label: 'No' }
         ]
       },
       {
         name: 'summary',
         label: 'Summary of Incident',
         type: 'textarea',
         required: true,
         placeholder: 'Enter summary'
       },
       {
         name: 'attachments',
         label: 'Add attachment',
         type: 'file',
         required: true,
         fileConfig: {
           accept: '.jpg,.png,.pdf,.doc,.docx',
           maxSize: '25MB',
           multiple: true,
           sources: ['device', 'dropbox']
         }
       }
     ],
     tableColumns: [
       { key: 'slNo', label: 'Sl No', width: 'w-16' },
       { key: 'incidentDateTime', label: 'Incident Date & Time', width: 'w-48' },
       { key: 'property', label: 'Property', width: 'w-48' },
       { key: 'customer', label: 'Customer', width: 'w-32' },
       { key: 'category', label: 'Category', width: 'w-40' },
       { key: 'dispatch', label: 'Dispatch', width: 'w-24' },
       { key: 'incidentNo', label: 'Incident No', width: 'w-32' },
       { key: 'date', label: 'Date', width: 'w-24' },
       { key: 'reporter', label: 'Reporter', width: 'w-32' },
       { key: 'actions', label: 'Actions', width: 'w-20' }
     ],
     mockData: [
       {
         id: 1,
         incidentDateTime: '01/09/2025, 12:00 am',
         property: 'Apple Distribution Center',
         customer: 'Apple Inc',
         category: 'Alcohol/Drug Use',
         dispatch: 'Yes',
         incidentNo: 'APDICE/25/10005',
         date: '02/09/2025',
         reporter: 'Tom Hanks',
         status: 'reported'
       },
       {
         id: 2,
         incidentDateTime: '10/09/2025, 11:15 am',
         property: 'Amazon Fulfillment Center',
         customer: 'Amazon.com Inc',
         category: 'Alcohol/Drug Use',
         dispatch: 'Yes',
         incidentNo: 'AMFUCE/25/10008',
         date: '02/09/2025',
         reporter: 'Tom Hanks',
         status: 'reported'
       },
       {
         id: 3,
         incidentDateTime: '11/08/2025, 01:11 am',
         property: 'Amazon Fulfillment Center',
         customer: 'Amazon.com Inc',
         category: 'Assault',
         dispatch: 'No',
         incidentNo: 'AMFUCE/25/10007',
         date: '02/09/2025',
         reporter: 'Tom Hanks',
         status: 'reported'
       },
       {
         id: 4,
         incidentDateTime: '19/08/2025, 09:00 pm',
         property: 'Walmart Distribution Center',
         customer: 'Walmart Inc',
         category: 'Attempted Burglary',
         dispatch: 'No',
         incidentNo: 'WADICE/25/10008',
         date: '02/09/2025',
         reporter: 'Tom Hanks',
         status: 'reported'
       },
       {
         id: 5,
         incidentDateTime: '09/09/2025, 10:10 pm',
         property: 'Amazon Go Store',
         customer: 'Amazon.com Inc',
         category: 'Alcohol/Drug Use',
         dispatch: 'Yes',
         incidentNo: 'AMGOST/25/10005',
         date: '02/09/2025',
         reporter: 'Kevin Spacey',
         status: 'reported'
       },
       {
         id: 6,
         incidentDateTime: '01/09/2025, 12:00 pm',
         property: 'Open AI Server Farm 1X',
         customer: 'Open AI',
         category: 'Community Rule Violation',
         dispatch: 'No',
         incidentNo: 'OPAISF/25/10004',
         date: '02/09/2025',
         reporter: 'Tom Hanks',
         status: 'reported'
       }
     ]
   }
 };
