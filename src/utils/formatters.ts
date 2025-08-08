import { Client } from "@/features/dashboard/home/types";

export function formatTableData(data: Client[]) {
  if(data){
    const columnFields = Object.keys(data[0]);
    const columns = columnFields.map((field) => ({
      key: field,
      label: field,
    }));
    const userColumns = [
      {
        key: "id",
        label: "ID",
      },
      {
        key: "username",
        label: "Username",
      },
      {
        key: "email",
        label: "Email",
      },
      {
        key: "verified",
        label: "Verified",
      },
    ]

    console.log("Data to displa", {columns, data});
    return {
      columns: userColumns,
      rows: data.map((user) => ({
        id: user.id,
        username: user.username,
        email: user.email,
        verified: user.verified ? 'Yes' : 'No',
      })),
    };
  }
  return {
    columns: [],
    rows: [],
  };
}