import { defineRouteConfig } from "@medusajs/admin-sdk";
import { TagSolid } from "@medusajs/icons";
import { useQuery } from "@tanstack/react-query";
import { sdk } from "../../lib/sdk";
import { useEffect, useMemo, useState } from "react";
import {
  Container,
  Heading,
  createDataTableColumnHelper,
  DataTable,
  DataTablePaginationState,
  useDataTable,
  Button,
  Table,
  Drawer,
  Text,
  Input,
} from "@medusajs/ui";
import { Link, useNavigate } from "react-router-dom";

type Brand = {
  id: string;
  name: string;
};
type BrandsResponse = {
  brands: Brand[];
  count: number;
  limit: number;
  offset: number;
};
const columnHelper = createDataTableColumnHelper<Brand>();

const columns = [
  columnHelper.accessor("id", {
    header: "ID",
  }),
  columnHelper.accessor("name", {
    header: "Name",
  }),
];
const BrandsPage = () => {
  const limit = 15;
  const [pagination, setPagination] = useState<DataTablePaginationState>({
    pageSize: limit,
    pageIndex: 0,
  });
  const offset = useMemo(() => {
    return pagination.pageIndex * limit;
  }, [pagination]);
  // TODO retrieve brands
  const { data, isLoading } = useQuery<BrandsResponse>({
    queryFn: () =>
      sdk.client.fetch("/admin/brands", {
        query: {
          limit,
          offset,
        },
      }),
    queryKey: [["brands", limit, offset]],
  });
  const table = useDataTable({
    columns,
    data: data?.brands || [],
    getRowId: (row) => row.id,
    rowCount: data?.count || 0,
    isLoading,
    pagination: {
      state: pagination,
      onPaginationChange: setPagination,
    },
  });
  useEffect(() => {
    console.log(table);
  }, []);

  return (
    <Container className="divide-y p-0">
      <DataTable instance={table}>
        <DataTable.Toolbar className="flex flex-col items-start justify-between gap-2 md:flex-row md:items-center">
          <div className="flex justify-between w-full">
            <Heading>Brands</Heading>
            <Link to="/brands/create">
              <Button type="button" variant="secondary" size="small">
                Create
              </Button>
            </Link>
          </div>
        </DataTable.Toolbar>
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.HeaderCell>ID</Table.HeaderCell>
              <Table.HeaderCell>Name</Table.HeaderCell>
              <Table.HeaderCell>Actions</Table.HeaderCell>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {data?.brands.map((brand) => {
              return (
                <Table.Row
                  key={brand.id}
                  className="[&_td:last-child]:w-[1%] [&_td:last-child]:whitespace-nowrap"
                >
                  <Table.Cell>{brand.id}</Table.Cell>
                  <Table.Cell>{brand.name}</Table.Cell>
                  <Table.Cell className="gap-1">
                    <EditDrawer id={brand.id} />
                    <Button variant="secondary" size="small">
                      delete
                    </Button>
                  </Table.Cell>
                </Table.Row>
              );
            })}
          </Table.Body>
        </Table>
        <DataTable.Pagination />
      </DataTable>
    </Container>
  );
};

export const config = defineRouteConfig({
  label: "Brands",
  icon: TagSolid,
});

export default BrandsPage;

const EditDrawer = ({ id }: any) => {
  const [open, setOpen] = useState(false);
  const [brand, setBrand] = useState("");
  const navigate = useNavigate();
  const { data } = useQuery<{ brand: Brand }>({
    queryFn: () => sdk.client.fetch(`/admin/brands/${id}`),
    queryKey: ["brand", id],
    enabled: open,
  });

  const handleEdit = async () => {
    try {
      await sdk.client.fetch(`/admin/brands/${id}`, {
        method: "PUT",
        body: { name: brand },
      });
      setOpen(false);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (open && data) {
      // Initialize form fields with data.brand values
      setBrand(data.brand.name);
    }
  }, [data]);

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <Drawer.Trigger asChild>
        <Button variant="secondary" size="small">
          edit
        </Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>Edit Brand,{id}</Drawer.Title>
        </Drawer.Header>
        <Drawer.Body className="p-4">
          <Input
            placeholder="brand name"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="mb-2"
          />
          <Button variant="secondary" onClick={handleEdit}>Edit</Button>
        </Drawer.Body>
      </Drawer.Content>
    </Drawer>
  );
};
