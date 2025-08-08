import type { StatusCardProps } from "@/features/dashboard/shared/status-card";
import type { TableColumn } from "@/features/dashboard/shared/table-sort";

export const userOverviewCardsDummy: StatusCardProps[] = [
  {
    title: "Users",
    completed: 900,
    total: 1200,
    stats: [
      { value: 900, label: "Verified" },
      { value: 300, label: "Unverified" },
    ],
  },
  {
    title: "Cards",
    completed: 250,
    total: 340,
    stats: [
      { value: 250, label: "Activated" },
      { value: 90, label: "unactivated" },
    ],
  },
  {
    title: "Wallets",
    completed: 400,
    total: 560,
    stats: [
      { value: 400, label: "Activated" },
      { value: 160, label: "Unactivated" },
    ],
  },
];

export const usersDummy = {
  columns: [
    { key: 'name', label: 'Name' },
    { key: 'username', label: 'Username' },
    { key: 'email', label: 'Email' },
    { key: 'kyc', label: 'KYC Status' },
  ] as TableColumn[],
  rows: [
    { name: 'Athena Weissnat', username: 'athena.w', email: 'Elouise.Prohaska@yahoo.com', kyc: 'Verified' },
    { name: 'Deangelo Runolfsson', username: 'deangelo.r', email: 'Kadin_Trantow87@yahoo.com', kyc: 'Unverified' },
    { name: 'Danny Carter', username: 'danny.c', email: 'Marina3@hotmail.com', kyc: 'Verified' },
    { name: 'Trace Tremblay PhD', username: 'trace.t', email: 'Antonina.Pouros@yahoo.com', kyc: 'Verified' },
    { name: 'Derek Dibbert', username: 'derek.d', email: 'Abagail29@hotmail.com', kyc: 'Unverified' },
    { name: 'Viola Bernhard', username: 'viola.b', email: 'Jamie23@hotmail.com', kyc: 'Verified' },
    { name: 'Austin Jacobi', username: 'austin.j', email: 'Genesis42@yahoo.com', kyc: 'Verified' },
    { name: 'Hershel Mosciski', username: 'hershel.m', email: 'Idella.Stehr28@yahoo.com', kyc: 'Unverified' },
    { name: 'Mylene Ebert', username: 'mylene.e', email: 'Hildegard17@hotmail.com', kyc: 'Verified' },
    { name: 'Lou Trantow', username: 'lou.t', email: 'Hillard.Barrows1@hotmail.com', kyc: 'Verified' },
    { name: 'Dariana Weimann', username: 'dariana.w', email: 'Colleen80@gmail.com', kyc: 'Unverified' },
    { name: 'Dr. Christy Herman', username: 'christy.h', email: 'Lilyan98@gmail.com', kyc: 'Verified' },
    { name: 'Katelin Schuster', username: 'katelin.s', email: 'Erich_Brekke76@gmail.com', kyc: 'Verified' },
    { name: 'Melyna Macejkovic', username: 'melyna.m', email: 'Kylee4@yahoo.com', kyc: 'Unverified' },
    { name: 'Pinkie Rice', username: 'pinkie.r', email: 'Fiona.Kutch@hotmail.com', kyc: 'Verified' },
    { name: 'Brain Kreiger', username: 'brain.k', email: 'Rico98@hotmail.com', kyc: 'Unverified' },
  ],
};

export const dummyCards = [
  {
    color: "#F7C148",
    cardHolderName: "Athena Weissnat",
    expiryMonth: "08",
    expiryYear: "26",
    cvv: "123",
    pan: "1234 5678 9012 3456",
    walletBalance: 12000.5,
  },
  {
    color: "#0A1128",
    cardHolderName: "Deangelo Runolfsson",
    expiryMonth: "11",
    expiryYear: "25",
    cvv: "456",
    pan: "9876 5432 1098 7654",
    walletBalance: 5400.75,
  },
  {
    color: "#F7C148",
    cardHolderName: "Danny Carter",
    expiryMonth: "03",
    expiryYear: "27",
    cvv: "789",
    pan: "1111 2222 3333 4444",
    walletBalance: 320.0,
  },
];

// ... existing code ...
import type { TransactionRow } from "@/features/dashboard/shared/transaction-table";

export const dummyTransactions: TransactionRow[] = [
  {
    invoiceId: "ID: 39635",
    recipient: "Kristin Watson",
    date: "17 Oct, 2020",
    location: "Orange",
    amount: "$119.99",
    status: "Completed",
  },
  {
    invoiceId: "ID: 22739",
    recipient: "Theresa Webb",
    date: "1 Feb, 2020",
    location: "Fairfield",
    amount: "$129.99",
    status: "Cancelled",
  },
  {
    invoiceId: "ID: 43178",
    recipient: "Darlene Robertson",
    date: "21 Sep, 2020",
    location: "Toledo",
    amount: "$49.99",
    status: "Pending",
  },
  {
    invoiceId: "ID: 43178",
    recipient: "Annette Black",
    date: "8 Sep, 2020",
    location: "Toledo",
    amount: "$109.99",
    status: "Completed",
  },
  {
    invoiceId: "ID: 97174",
    recipient: "Savannah Nguyen",
    date: "1 Feb, 2020",
    location: "Toledo",
    amount: "$69.99",
    status: "Cancelled",
  },
  {
    invoiceId: "ID: 43756",
    recipient: "Floyd Miles",
    date: "17 Oct, 2020",
    location: "Naperville",
    amount: "$59.99",
    status: "Completed",
  },
  {
    invoiceId: "ID: 43756",
    recipient: "Darrell Steward",
    date: "24 May, 2020",
    location: "Toledo",
    amount: "$129.99",
    status: "Pending",
  },
  {
    invoiceId: "ID: 70668",
    recipient: "Marvin McKinney",
    date: "22 Oct, 2020",
    location: "Austin",
    amount: "$69.99",
    status: "Completed",
  },
  {
    invoiceId: "ID: 70668",
    recipient: "Esther Howard",
    date: "1 Feb, 2020",
    location: "Pembroke Pines",
    amount: "$99.99",
    status: "Cancelled",
  },
  {
    invoiceId: "ID: 39635",
    recipient: "Jenny Wilson",
    date: "22 Oct, 2020",
    location: "Fairfield",
    amount: "$79.99",
    status: "Pending",
  },
  {
    invoiceId: "ID: 43178",
    recipient: "Cody Fisher",
    date: "21 Sep, 2020",
    location: "Fairfield",
    amount: "$89.99",
    status: "Pending",
  },
];