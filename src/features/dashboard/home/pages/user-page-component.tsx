import { dummyTransactions, usersDummy } from "@/utils/dummy";
import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import ErrorComponent from "../../shared/error-component";
import { toast } from "react-toastify";
import { TabLayout } from "../../shared/tab-layout";
import {
  IconCreditCard,
  IconWallet,
  IconArrowsExchange,
  IconActivity,
  IconDeviceSim,
} from "@tabler/icons-react";
import AccountInformation from "../components/account-information";
import { CardsComponent } from "../components/cards-component";
import {
  TransactionRow,
  TransactionTable,
} from "../../shared/transaction-table";
import { useHomeModal } from "../hooks/useHomeModal";

export default function UserPageComponent() {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const { usersTransactionModal } = useHomeModal();

  const user = useMemo(() => {
    return usersDummy.rows.find((u) => u.username === id) || null;
  }, []);

  const tabItems = [
    {
      value: "cards",
      label: "Cards",
      icon: <IconCreditCard size={16} />,
      content: <CardsComponent />,
    },
    {
      value: "esims",
      label: "Esims",
      icon: <IconDeviceSim size={16} />,
      content: <div>Esims</div>,
    },
    {
      value: "transactions",
      label: "Transactions",
      icon: <IconArrowsExchange size={16} />,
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
      value: "activities",
      label: "Activities",
      icon: <IconActivity size={16} />,
      content: <div>Activities</div>,
    },
  ];

  return user ? (
    <div className="p-5 w-full overflow-y-auto gap-16 flex flex-col h-[90%]">
      <AccountInformation />
      <TabLayout tabs={tabItems} defaultValue="cards" />
    </div>
  ) : (
    <ErrorComponent
      message="User not found"
      onRetry={() => {
        toast.success("Retry works");
      }}
    />
  );
}
