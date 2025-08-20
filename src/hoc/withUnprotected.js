/* eslint-disable react/display-name */
import { useRouter } from "next/navigation";
import { useUser } from "@/context/User";

export default function withUprotected(Pages) {
  return (props) => {
    const router = useRouter();
    const user = useUser();
    const { uid } = user;

    if (uid) {
      router.replace("/dashboard");
      return <></>;
    }
    return <Pages {...props} />;
  };
}
