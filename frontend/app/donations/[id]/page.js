import { useParams } from "react-router-dom";
import PublicLayout from "../../../components/PublicLayout";
import DonationReceipt from "../../../components/DonationReceipt";
export default function Receipt() {
  const { id } = useParams();
  return (
    <PublicLayout>
      <DonationReceipt id={id} />
    </PublicLayout>
  );
}
