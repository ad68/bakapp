
import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
type Employee = {
    accountNumber: string;
    address: string;
    allocatedCommission: number | null;
    amountChild: number | null;
    amountMarital: number | null;
    amountTotal: number | null;
    amountTotalFa: string | null;
    basicSalary: number;
    birthDate: string;
    birthPlace: string;
    contractType: "PERMANENT" | string;
    createdBy: string;
    createdOn: string;
    editable: boolean | null;
    educationType: "MIDDLE_SCHOOL" | string;
    enable: boolean;
    fatherName: string;
    fieldStudy: string;
    firstName: string;
    footerImage: string | null;
    fullName: string | null;
    gender: "MALE" | "FEMALE" | string;
    headerImage: string | null;
    id: number;
    idd: number | null;
    job: string;
    lastName: string;
    latitude: number | null;
    localDateFa: string | null;
    longitude: number | null;
    maritalStatus: "SINGLE" | "MARRIED" | string;
    militaryStatus: string;
    mobileNumber: string;
    modifiedBy: string;
    modifiedOn: string;
    nationalCode: string;
    nationalId: string;
    numberChildren: number | null;
    personalInfoStatus: string;
    personalSignature1: string | null;
    personalSignature2: string | null;
    personnelCode: string;
    placeOfIssue: string;
    postalCode: string;
    province: string;
    regDate: number;
    sealUrl: string | null;
    signature: string | null;
    sheba: string | null,
    verify: boolean,
    residentialStatus: string | "OWNER" | "RENTED" | "PARENTAL_HOME"
};
type EmployeeState = {
    employee: Employee | undefined;
    setEmployee: (employee: Employee) => void;
};

export const useNegotiationStore = create<EmployeeState>()(
    devtools(
        (set) => ({
            employee: undefined,
            setEmployee: (value) => set({ employee: value }, false, 'auth/setEmployee'),
        }),
        {
            name: 'negotiation-store',
        }
    )
);
