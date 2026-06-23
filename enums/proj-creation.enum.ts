export enum TypeOfInd{
    TECHNOLOGY='Technology',
    FINAN_AND_INVEST='Financial and Investments',
    FOOD_AND_BEVERAGES='Food and Beverages',
    CONSULTING_SERVICES='Consulting Services',
    LAW_AND_LEGAL_SERVICES='Law and Legal Services',
    ADVERTISING_AND_MARKETING='Advertising and Marketing',
    CONSTRUCTION='Construction',
    ARCHITECTURE_AND_INTERIOR_DES='Architecture and Interior Design',
    FILM_MEDIA_PUBLISHING='Film, Media and Publishing',
    HOSPITALITY='Hospitality',
    NON_PROFIT='Non Profit',
    GOVERNMENT='Government',
    COWORKING='Coworking',
    MANAGED_WORKING='Managed Working',
    RESIDENTIAL='Residential',
    RETAIL='Retail',
    HEALTHCARE='HealthCare',
    BFSI='BFSI',
    OTHER='Other',
}
export enum LeadSource{
    ONLINE='Online',
    OFFLINE_REP_SOP='Offline - REP / SOP',
    OFFLINE_KEY_ACCOUNTS='Offline - Key Accounts',
    REFERRAL='Referral',
    EVENTS='Events',
}
export enum ClientType{
    PROPRIETORSHIP='Proprietorship',
    PARTNERSHIP='Partnership',
    PRIVATE_LIMITED_COMPANY ='Private Limited Company',
    LIMITED_LIABILITY_PARTNERSHIP='Limited Liability Partnership',
    LIMITED_LIABILITY_COMPANY='Limited Liability Company',
    PUBLIC_LIMITED_COMPANY='Public Limited Company',
    C_CORP='C - Corp',
    S_CORP='S - Corp',
    ONE_PERSON_COMPANY='One Person Company',
    INDIVIDUAL='Individual',
}
export enum ClientClass{
    c1='C1',
    c2='C2',
    c3='C3',
    c4='C4',
}

export enum ConstructionType{
    CO_WORKING='Co-working',
    COMMERCIAL_SPACE='Commercial Space',
    CORPORATE_OFFICE='Corporate Office',
    CORPORATE_OFFICE_3='Corporate Office 3',
    CORPORATE_OFFICE_4='Corporate Office 4',
    CORPORATE_OFFICE_5='Corporate Office 5',
    CORPORATE_OFFICE_1='Corporate Office1',
    DEMO='DEMO',
    HOSPITAL='Hospital',
    HOSPITALITY='Hospitality',
    HOTEL='Hotel',
    MALL='MALL',
    MEDICAL_OFFICE='Medical Office',
    MULTI_FAMILY_APARTMENT='Multi Family Apartment',
}

export enum SiteType{
    BARE_SHELL='Bare Shell',
    WARM_SHELL='Warm Shell',
    FURNISHED='Furnished',
    UNDER_CONSTRUCTION='Under Construction',
    FULLY_CONSTRUCTED='Fully Constructed'
}

 export const DropdownOptions = {
    TypeOfInd : TypeOfInd,
    LeadSource : LeadSource,
    ClientType : ClientType,
    ClientClass : ClientClass,
    ConstructionType : ConstructionType,
    Sitetype : SiteType,
}
