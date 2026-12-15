import { useParams } from "react-router-dom";
import PublicLayout from "../../../components/PublicLayout";
import NgoDetails from "../../../components/NgoDetails";
export default function Ngo() {
  const { email } = useParams();
  return (
    <PublicLayout>
      <NgoDetails email={email} />
    </PublicLayout>
  );
}
