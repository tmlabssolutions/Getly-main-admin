import {
  IconActivity,
  IconArrowsExchange,
  IconCreditCard,
  IconDeviceSim,
} from "@tabler/icons-react";
import {
  TransactionRow,
  TransactionTable,
} from "../../shared/transaction-table";
import { CardsComponent } from "../../home/components/cards-component";
import { dummyTransactions } from "@/utils/dummy";
import { useHomeModal } from "../../home/hooks/useHomeModal";
import { TabLayout } from "../../shared/tab-layout";

export default function TransactionPageComponent() {
  const { usersTransactionModal } = useHomeModal();
  const tabItems = [
    {
      value: "cards",
      label: "All Transactions",
      icon: <IconCreditCard size={16} />,
      content: (
        <TransactionTable
          rows={dummyTransactions}
          columns={[
            { key: "invoiceId", label: "Invoice Id" },
            { key: "recipient", label: "Recipient" },
            { key: "date", label: "ADate" },
            { key: "location", label: "Location" },
            { key: "amount", label: "Amount" },
            { key: "status", label: "Status" },
          ]}
          onRowClicked={(data: TransactionRow) => {
            usersTransactionModal(data);
          }}
        />
      ),
    },
    {
      value: "esims",
      label: "Esim Transactions",
      icon: <IconDeviceSim size={16} />,
      content: (
        <TransactionTable
          rows={dummyTransactions}
          columns={[
            { key: "invoiceId", label: "Invoice Id" },
            { key: "recipient", label: "Recipient" },
            { key: "date", label: "ADate" },
            { key: "location", label: "Location" },
            { key: "amount", label: "Amount" },
            { key: "status", label: "Status" },
          ]}
          onRowClicked={(data: TransactionRow) => {
            usersTransactionModal(data);
          }}
        />
      ),
    },
  ];
  return (
    <div className="p-5 overflow-y-auto">
      <TabLayout tabs={tabItems} defaultValue="cards" />
    </div>
  );
}
