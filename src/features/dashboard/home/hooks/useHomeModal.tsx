import Button from "@/shared/ui/Button";
import { Input } from "@mantine/core";
import { modals } from "@mantine/modals";
import { useState } from "react";
import { IMaskInput } from "react-imask";
import { toast } from "react-toastify";
import { ActivateCard } from "../modals/activate-card";
import TransactionDetails from "../modals/transaction-details";
import { TransactionRow } from "../../shared/transaction-table";

export const useHomeModal = () => {
  /* User Section */
  // Card Activation Modal
  const cardActivationModal = () => {
    modals.open({
      title: "Activate Card",
      children: <ActivateCard />,
    });
  };

  const usersTransactionModal = (data: TransactionRow) => {
    modals.open({
      title: "Transaction Details",
      children: <TransactionDetails data={data} />,
    });
  };

  return { cardActivationModal, usersTransactionModal };
};
