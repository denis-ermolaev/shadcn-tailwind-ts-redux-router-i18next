import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { type users } from "@/features/User/connectServer";
import { useNavigate } from "react-router-dom";

export function FormUserTable({ users }: { users: users }) {
  const navagate = useNavigate();
  return (
    <>
      <div>
        <Table>
          <TableCaption>A list of all users.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[100px]">Login</TableHead>
              <TableHead className="text-right">Password</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((value) => (
              <TableRow
                key={value.id}
                onClick={() => {
                  navagate(`/user-details/${value.id}`);
                }}
              >
                <TableCell className="font-medium">{value.login}</TableCell>
                <TableCell className="text-right">{value.password}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
