"use client";
import { Paper, Text, Box } from "@mantine/core";
import Image from "next/image";

export default function AuthSideBar() {
  return (
    <Box className="w-1/2 h-full border-r border-[var(--gray-dark)] bg-[var(--primary-subtle)] flex flex-col items-center justify-center">
      <Paper shadow="xs">
        <Image
          src={"/icon.png"}
          width={200}
          height={200}
          style={{ borderRadius: 12 }}
          alt="getly-splash"
        />
      </Paper>
      <Text fw={600} c="gray.4" mt="md">
        @Getly Admin Protal
      </Text>
    </Box>
  );
}
