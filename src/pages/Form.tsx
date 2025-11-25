import { FormUser } from "@/features/User/FormUser";
import { useLoaderData } from "react-router-dom";
import { type users } from "@/features/User/connectServer";
import { Separator } from "@/components/ui/separator";
import { Card, CardContent } from "@/components/ui/card";

export default function Form() {
  const users: users = useLoaderData();
  console.log(users, typeof users);
  return (
    <>
      <Card className="shadow-lg mx-auto w-full max-w-4xl">
        <CardContent className="space-y-6">
          <FormUser users={users} />
          <Separator className="mt-2 mb-2" />
        </CardContent>
      </Card>
    </>
  );
}
