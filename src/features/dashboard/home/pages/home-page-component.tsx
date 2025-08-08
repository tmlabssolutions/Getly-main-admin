import { Grid, GridCol } from "@mantine/core";
import { StatusCard } from "../../shared/status-card";
import { userOverviewCardsDummy, usersDummy } from "@/utils/dummy";
import { TableSort } from "../../shared/table-sort";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { useHomeContext } from "../../providers";
import { formatTableData } from "@/utils/formatters";

export default function HomePageComponent() {
  const router = useRouter();
  const { users, loading, error, toggleRetrieveUsers } = useHomeContext();

  console.log("Users", users);
  return (
    <div className="flex flex-col gap-4">
      {users && users?.summary && (
        <Grid>
          <GridCol span={4}>
            <StatusCard
              title="Users"
              completed={users.summary.users.activated}
              total={
                users?.summary.users.unactivated +
                users?.summary.users.activated
              }
              stats={[
                {
                  value: users?.summary.users.unactivated,
                  label: "Unactivated",
                },
                {
                  value: users?.summary.users.activated,
                  label: "Activated",
                },
              ]}
              percentage={users?.summary.users.percentage}
            />
          </GridCol>
          <GridCol span={4}>
            <StatusCard
              title="Cards"
              completed={users.summary.cards.activated}
              total={
                users?.summary.cards.unactivated +
                users?.summary.cards.activated
              }
              stats={[
                {
                  value: users?.summary.cards.unactivated,
                  label: "Unactivated",
                },
                {
                  value: users?.summary.cards.activated,
                  label: "Activated",
                },
              ]}
              percentage={users?.summary.cards.percentage}
            />
          </GridCol>
        </Grid>
      )}

      {users && (
        <TableSort
          {...formatTableData(users.data)}
          onRowClicked={(data) => {
            router.push(
              `/dashboard/user-details?id=${encodeURIComponent(data.id)}`
            );
            // toast.success(`${data.username} Clicked`);
          }}
        />
      )}

      {/* <StatusCard /> */}
    </div>
  );
}
