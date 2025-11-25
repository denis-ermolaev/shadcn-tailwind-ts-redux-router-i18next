import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { users } from "@/features/User/connectServer";
import { FormUserDetail } from "@/features/User/FormUserDetail";
import { useLoaderData } from "react-router-dom";

export default function UserDetails() {
  const userData: users[0] = useLoaderData();
  return (
    <>
      <Card className="w-full max-w-4xl mx-auto shadow-lg">
        <CardHeader>
          <div className="flex flex-col md:flex-row items-center justify-between mb-2">
            <CardTitle className="text-xl md:text-2xl font-extrabold text-gray-900 dark:text-gray-50">
              Детальная информация о пользователе
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <FormUserDetail userData={userData} />
        </CardContent>
      </Card>
    </>
  );
}
