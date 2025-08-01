import { Button, Container, Heading, Input } from "@medusajs/ui";
import { sdk } from "../../../lib/sdk";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateBrandsPage = () => {
  const [name, setName] = useState("");
  const navigate = useNavigate();
  const handleCreate = async () => {
    const res: Response = await sdk.client.fetch("/admin/brands", {
      method: "POST",
      body: {
        name: name,
      },
    });

    if (res) {
      console.log(res, "res will be ressing");
      navigate("/brands");
    }
  };

  return (
    <div>
      <Heading className="mb-1">Brands</Heading>

      <Container className="divide-y p-4 ">
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="brand name"
          className="mb-2"
        />
        <Button onClick={handleCreate} variant="secondary">
          Create
        </Button>
      </Container>
    </div>
  );
};

// export const config = defineRouteConfig({
//   label: "Brands",
//   icon: TagSolid,
// });

export default CreateBrandsPage;
