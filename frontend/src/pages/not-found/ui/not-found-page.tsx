import { Button } from "@/shared/ui/kit/button";
import { Text } from "@/shared/ui/typography/text";
import { useNavigate } from "react-router-dom";

export const NotFoundPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-10 items-center justify-center w-full h-full text-center">
      <Text className="text-5xl">NOT FOUND</Text>
      <Button onClick={() => navigate("/search")}>Go to the main page</Button>
    </div>
  );
};
